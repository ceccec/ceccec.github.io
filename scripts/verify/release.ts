/**
 * THE THINGS THAT ONLY FAIL AT PUBLISH TIME, RUN BEFORE PUBLISH TIME.
 *
 * verify:all is the commit gate and it is green on trees that cannot ship. Two proofs of that from
 * this repository's own history: GitHub Pages was red for a month because `docs:build` is not in
 * verify:all and nothing else runs the VitePress build; and @ceccec/double-torus 1.4.0 went to npm
 * with four modules missing from its declaration graph, because the package build gated on the
 * ENTRY declaration existing rather than on the graph closing. Both were caught by a human, late.
 *
 * This runs the publish-time surface and nothing else. It is deliberately NOT in verify:all — it is
 * slow, and a commit gate that takes minutes gets bypassed, which is worse than a gate that is
 * scoped. It belongs in front of a release, and as of 2026-09-25 that is where it finally runs:
 * publish-package.yml calls it before the publish step. Until then it belonged there in prose only
 * and had zero callers, which is the same as not existing — a gate nothing invokes cannot refuse.
 *
 * The note this header used to carry said it was expected to be RED, because four folds had inferred
 * types that could not be serialized and held the declaration graph open. That was true when written
 * and is not true now: measured 2026-09-25, 7/7 green, with the published-declaration step reporting
 * bundler 0 · skipLibCheck 0 · nodenext 0 against the 10 · 0 · 338 that shipped in 1.4.0. The hole
 * closed and the note outlived it — which is why a status claim belongs in the output, not the prose.
 */

import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { inputDigest } from '../tools/gate-universe-audit.ts'
import { measureBundle } from './purity.ts'
import { latestReceipt } from './status.ts'

type Step = { readonly name: string; readonly run: () => { ok: boolean; detail: string; deferred?: true } }

function shell(cmd: string, args: readonly string[], cwd: string = process.cwd()) {
  const r = spawnSync(cmd, [...args], { cwd, encoding: 'utf8', timeout: 1_800_000 })
  // stdout and stderr kept APART. Merging them put npm's progress notices in front of the JSON that
  // `npm pack --json` writes to stdout, and the manifest reader took the first `[` it found inside a
  // notice — reported as "could not read the pack manifest", which reads like a broken package.
  return { code: r.status ?? 1, out: `${r.stdout ?? ''}${r.stderr ?? ''}`, stdout: r.stdout ?? '' }
}

const STEPS: readonly Step[] = [
  {
    name: 'docs:build — the Pages build, which verify:all never runs',
    run: () => {
      // ONE BUILD PER LAND. Inside `npm run land` with docs:build among its gates, the land builds this same tree with --force
      // right after the stream, and verify:build-time reads that dist. Building here as well cost a second VitePress pass
      // (113 s measured) — and the seal it left could not be trusted: the stream runs enforcement:trinity beside this step,
      // which overwrote the built-pending marker, so its trinity left merkle.key alone and the land rebuilt anyway. So the
      // step DEFERS, by name — never reported as OK, never counted as a pass the land did not earn.
      if (process.env.LAND_DOCS_BUILD === '1') return { ok: true, deferred: true, detail: "deferred to the land's docs:build gate (--force), which builds this same tree after the stream" }
      const { code, out } = shell('npm', ['run', 'docs:build'])
      // THE SEAL LINE IS NOT A RELIABLE SIGNAL and requiring it made this step flaky: two consecutive
      // runs of the same tree gave OK and then FAIL, because a warm build skips the work that prints
      // it. A gate whose verdict depends on cache state is worse than no gate. Exit code and the
      // absence of a build failure are what actually distinguish a shippable build.
      const failed = /Build failed|✗/.test(out)
      const sealed = /Enforcement trinity complete/.test(out)
      // THE DETAIL WAS BLIND AND THAT COST A DIAGNOSIS. `out.match(/error[^\n]*/i)` takes the FIRST line
      // containing the word, and Vite prints `error:` on its own line with the message underneath — so a
      // failing Pages build reported the string "error:" and nothing else, while the real cause sat in a
      // buffer this step captured and never printed. Two publishes were traced with that as the only
      // evidence. On failure the tail of the actual output goes to the log: a step that refuses has to say
      // why, and a captured buffer nobody prints is the same defect as a measurement nobody reads.
      if (code !== 0 || failed) {
        const tail = out.split('\n').filter((l) => l.trim()).slice(-12).join('\n')
        console.log(`  docs:build output (last lines):\n${tail}`)
      }
      return { ok: code === 0 && !failed, detail: code !== 0 ? (out.match(/\berror\b[^\n]*\n?[^\n]*/i)?.[0] ?? 'failed').replace(/\s+/g, ' ').slice(0, 200) : sealed ? 'built and sealed' : 'built (warm — the trinity line is only printed on a cold run)' }
    },
  },
  {
    name: 'kernel — the root package artifact',
    run: () => {
      const { code, out } = shell('npm', ['run', 'build:package'])
      const built = existsSync(join(process.cwd(), 'packages/kernel/index.mjs')) && existsSync(join(process.cwd(), 'packages/kernel/index.d.ts'))
      return { ok: code === 0 && built, detail: built ? 'index.mjs + index.d.ts present' : (out.match(/error[^\n]*/i)?.[0] ?? 'not produced').slice(0, 120) }
    },
  },
  {
    name: 'core — bundle AND a closed declaration graph',
    run: () => {
      const { code, out } = shell('node', ['./build.mjs'], join(process.cwd(), 'packages/double-torus'))
      const closed = /declaration graph closes/.test(out)
      const missing = out.match(/(\d+) declaration import\(s\) resolve to nothing/)
      return { ok: code === 0 && closed, detail: closed ? 'every emitted .d.ts import resolves' : `${missing?.[1] ?? '?'} declaration import(s) resolve to nothing — a consumer sees each as TS2307` }
    },
  },
  {
    name: 'the published declarations type-check as a consumer sees them',
    run: () => {
      // THE NUMBER A CONSUMER GETS, not a proxy for it. The declaration graph closing means the files
      // EXIST; it does not mean they check. Both were measured against the published 1.4.0 before this
      // wave — bundler 10, skipLibCheck 0, nodenext 338 — and the first two are the modes real projects
      // use. nodenext is measured and NOT gated, for a reason stated in the detail line.
      const tsc = join(process.cwd(), 'node_modules/.bin/tsc')
      if (!existsSync(tsc)) return { ok: false, detail: 'typescript not installed' }
      const entry = 'packages/double-torus/dist/index.d.ts'
      if (!existsSync(join(process.cwd(), entry))) return { ok: false, detail: 'dist not built' }
      const count = (mode: readonly string[]) =>
        (shell(tsc, ['--noEmit', '--ignoreConfig', '--target', 'es2022', '--strict', ...mode, entry]).out.match(/error TS/g) ?? []).length
      const bundler = count(['--module', 'esnext', '--moduleResolution', 'bundler'])
      const skipLib = count(['--skipLibCheck', '--module', 'nodenext', '--moduleResolution', 'nodenext'])
      const nodenext = count(['--module', 'nodenext', '--moduleResolution', 'nodenext'])
      // nodenext IS gated now. It was not, for one wave: it rejects a relative import in a .d.ts that
      // carries no file extension (TS2834), and this corpus wrote every relative import extensionless
      // — its convention, in 2823 places. Closing the declaration graph made that visible at its true
      // size, 2670 errors, and the convention has since moved: every relative import in src/ names
      // <folder>/index.ts, which the build rewrites to .js on emit. All three modes are 0, so all
      // three are held. The reason not to gate was the convention, and the convention changed.
      return {
        ok: bundler === 0 && skipLib === 0 && nodenext === 0,
        detail: `bundler ${bundler} · skipLibCheck ${skipLib} · nodenext ${nodenext} — all three held (published 1.4.0 measured 10 · 0 · 338)`,
      }
    },
  },
  {
    name: 'purity of the freshly built artifacts',
    run: () => {
      const kernel = measureBundle('packages/kernel/index.mjs')
      const core = measureBundle('packages/double-torus/dist/index.js')
      if (!kernel) return { ok: false, detail: 'kernel not built' }
      const impure = Object.entries(kernel.counts).filter(([, n]) => n > 0)
      return { ok: impure.length === 0, detail: impure.length ? `kernel: ${impure.map(([k, n]) => `${k}×${n}`).join(', ')}` : `kernel pure · core nondeterminism ${core?.counts['Math.random'] ?? '?'}` }
    },
  },
  {
    name: 'the root tarball carries the kernel and nothing unexpected',
    run: () => {
      const { code, stdout } = shell('npm', ['pack', '--dry-run', '--json'])
      if (code !== 0) return { ok: false, detail: 'npm pack failed' }
      try {
        const files: string[] = (JSON.parse(stdout.slice(stdout.indexOf('['))) as any)[0].files.map((f: any) => f.path)
        const hasKernel = files.some((f) => f.startsWith('packages/kernel/'))
        const strays = files.filter((f) => !/^(packages\/kernel\/|LICENSE|README|package\.json)/.test(f))
        return { ok: hasKernel && strays.length === 0, detail: `${files.length} file(s)${strays.length ? ` — unexpected: ${strays.slice(0, 3).join(', ')}` : ''}` }
      } catch { return { ok: false, detail: 'could not read the pack manifest' } }
    },
  },
  {
    name: 'no package declares a dependency its artifact does not use',
    run: () => {
      const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'))
      const deps = Object.keys(pkg.dependencies ?? {})
      if (!deps.length) return { ok: true, detail: 'root declares none, and ships only the kernel' }
      const kernel = readFileSync(join(process.cwd(), 'packages/kernel/index.mjs'), 'utf8')
      const unused = deps.filter((d) => !kernel.includes(d))
      return { ok: unused.length === 0, detail: unused.length ? `declared but unused by the artifact: ${unused.join(', ')}` : `${deps.length} declared, all reached` }
    },
  },
  {
    name: 'live surfaces, when the tag is what is running',
    run: () => {
      // The context is read from the environment the workflow provides, never from a flag a hand sets.
      const atTag = (process.env.GITHUB_REF ?? '').startsWith('refs/tags/')
      if (!atTag) return { ok: true, detail: 'not at a tag ref — live surfaces gate the tag (release-cut), not this tree' }
      const r = latestReceipt(process.cwd())
      if (!r) return { ok: false, detail: 'at a tag with no stream receipt over this tree — live surfaces unmeasured, not green' }
      return { ok: r.violatedLive.length === 0, detail: r.violatedLive.length ? `refused live surface(s): ${r.violatedLive.join(', ')}` : `${Object.values(r.surfaces).filter((x) => x === 'live').length} live surface(s) clean in receipt ${r.address}` }
    },
  },
  {
    /**
     * A TAG MUST NOT REST ON A COUNT OF A LIST (owner, 2026-12-25: "v1.6.0!!!!").
     *
     * .githooks/cluster-gate.mjs carries a hand-written list of 48 gate names and prints that all of them passed
     * with zero gaps; package.json defines 101. Measured on 2026-12-25, five of the 52 it never ran were refusing,
     * three of them written that same day. A release cut on the hook's sentence would have been cut on the length
     * of that list, which is why this step exists and why it belongs here rather than in the commit gate: an
     * unmeasured tree must stop the tag, not the repair — enrolling a refusing gate in every commit would freeze
     * the very work that discharges it.
     *
     * scripts/tools/gate-universe-audit.ts writes the measurement and the tree it measured. This reads both: a
     * receipt from another tree is a memory, not a measurement, and is refused as such.
     */
    name: 'the whole gate universe was measured on this tree',
    run: () => {
      const file = '.vitepress/receipts/gate-universe.json'
      let json: { inputs?: Record<string, string>; universe?: number; gates?: { gate: string; exit: number }[] }
      try {
        json = JSON.parse(readFileSync(join(process.cwd(), file), 'utf8'))
      } catch {
        return { ok: false, detail: `${file} is absent — run npm run audit:gate-universe before cutting` }
      }
      const now = inputDigest(process.cwd())
      const moved = Object.keys(now).filter((k) => now[k] !== json.inputs?.[k])
      if (moved.length) {
        return { ok: false, detail: `${file} was measured before ${moved.join(', ')} last changed — run npm run audit:gate-universe again` }
      }
      // A GATE CANNOT BE ITS OWN PRECONDITION. This step reads the receipt, so a run of the audit records this very
      // gate as refusing whenever the receipt it read was stale — and counting that here would inflate the list with
      // the consequence of reading it. Every other gate's verdict stands as measured.
      const failing = (json.gates ?? []).filter((g) => g.exit !== 0 && g.gate !== 'verify:release')
      return {
        ok: failing.length === 0,
        detail: failing.length
          ? `${failing.length} of ${json.universe} gate(s) refuse on this tree: ${failing.map((g) => g.gate).join(', ')}`
          : `all ${json.universe} gate(s) in the tree pass on src ${now.src.slice(0, 12)}`,
      }
    },
  },
]

export function assertReleaseReady(): void {
  const results = STEPS.map((s) => ({ name: s.name, ...s.run() }))
  for (const r of results) console.log(`  ${r.deferred ? 'DEFER' : r.ok ? 'OK  ' : 'FAIL'} ${r.name}\n         ${r.detail}`)
  const failed = results.filter((r) => !r.ok)
  const deferred = results.filter((r) => r.deferred)
  console.log(`\nrelease surface: ${results.length - failed.length - deferred.length}/${results.length} green${deferred.length ? ` · ${deferred.length} deferred to the land` : ''}`)
  if (failed.length) {
    throw new Error(`${failed.length} publish-time step(s) fail on a tree verify:all calls clean — this is the gap that put a red Pages build up for a month and a broken declaration graph on npm`)
  }
}
