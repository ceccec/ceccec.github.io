/**
 * PATH STRINGS MUST NAME FILES THAT EXIST.
 *
 * A rename rewrites imports; it does not rewrite the repository paths that live inside
 * STRING LITERALS — crack-ledger provenance, gate rosters, fold homes, doc references.
 * Those rot silently, because no compiler reads them. verify:imports covers specifiers;
 * this covers the other half.
 *
 * Found 67 on the first run; 9 were rename rot in .vue data-logic attributes and are fixed.
 * The 58 that remain include:
 *   twelve .vue displays whose data-logic names a co-located index.ts that was never
 *     written — src/fire/alchemy, the six under src/render/compute, thunder/movie
 *   ten src/routes/* paths in water/digit, left behind when routes moved to wind/routes
 *   the consolidated gate cites seven Clay proofs under src/pair/formal/proofs/*.lean
 *     that do not exist — aspirational paths, naming where a proof WOULD go
 *
 * Aspirational paths are legitimate; silently rotten ones are not. The ratchet keeps both
 * visible and stops the count rising, without forcing a judgement about which is which.
 *
 * THE SECOND HALF: package.json. The quoted-literal scan above never read it, because an npm
 * script embeds its path bare inside a longer command string. So the monolith dissolve of
 * 2026-08-03 moved five folds and left 137 scripts pointing at the old homes for forty days —
 * three of the crack-finding CLIs among them, dying at "bundle entry missing" before measuring
 * anything, while the gate that certifies them stayed green. A script that cannot launch is not
 * aspirational; it is a dead command. That count is a hard zero, not a floor.
 */

import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { ratchet, everyRatchet, decided } from './status.ts'


/** Segment-matched, never substring: this repository is named "ceccec.github.io", which
 *  contains ".git" — a substring test would exclude the whole tree. */
// `.lake` is Lake's build output under src/heaven/compute (the Sparkle dependency's own tests name paths
// relative to ITS repository); build products are excluded for the same reason dist is.
const SKIP = new Set(['node_modules', 'cache', 'dist', '.git', '.temp', '.lake'])
const SCAN = /\.(ts|mts|vue)$/
/** A literal that looks like a repo-relative path to a file. */
const PATHISH = /['"`]((?:src|scripts|lean|docs)\/[A-Za-z0-9_./-]+\.(?:ts|tsx|vue|mts|mjs|lean|json|md|css))['"`]/g

export type DeadPath = { path: string; citedBy: string[] }
/** A bare repo path inside an npm script line — unquoted, bounded by whitespace. */
const SCRIPT_PATH = /(?:^|\s)((?:src|scripts|lean|docs)\/[A-Za-z0-9_./-]+\.(?:ts|mts|mjs|js|json|lean|md))(?=\s|$)/g

export type DeadScript = { name: string; path: string }

function sources(root: string): string[] {
  const out: string[] = []
  const walk = (dir: string) => {
    let entries: string[] = []
    try {
      entries = readdirSync(dir)
    } catch {
      return
    }
    for (const entry of entries) {
      const p = join(dir, entry)
      let st
      try {
        st = statSync(p)
      } catch {
        continue
      }
      if (st.isDirectory()) {
        if (!SKIP.has(entry)) walk(p)
      } else if (SCAN.test(entry)) out.push(p)
    }
  }
  for (const d of ['src', '.vitepress', 'scripts']) walk(join(root, d))
  return out
}

export function findDeadPaths(root: string = process.cwd()): DeadPath[] {
  const missing = new Map<string, Set<string>>()
  for (const file of sources(root)) {
    let text = ''
    try {
      text = readFileSync(file, 'utf8')
    } catch {
      continue
    }
    for (const m of text.matchAll(PATHISH)) {
      const p = m[1]!
      if (existsSync(join(root, p))) continue
      if (!missing.has(p)) missing.set(p, new Set())
      missing.get(p)!.add(relative(root, file))
    }
  }
  return [...missing].map(([path, who]) => ({ path, citedBy: [...who] })).sort((a, b) => a.path.localeCompare(b.path))
}

/** Every tracked path in git's index — one `git ls-files -z` call instead of 200+ subprocess spawns. */
function trackedFilesSet(root: string): Set<string> {
  try {
    const raw = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
    return new Set(raw.split('\0').filter(Boolean))
  } catch {
    return new Set()
  }
}

export function findDeadScriptPaths(root: string = process.cwd()): DeadScript[] {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { scripts?: Record<string, string> }
  const trackedSet = trackedFilesSet(root)
  const out: DeadScript[] = []
  for (const [name, cmd] of Object.entries(pkg.scripts ?? {})) {
    for (const m of cmd.matchAll(SCRIPT_PATH)) {
      const p = m[1]!
      // EXISTING ON THIS DISK IS NOT THE TEST — BEING IN THE REPOSITORY IS. A script registered in package.json
      // while its file is still untracked passes existsSync here and is dead in every fresh clone, which is
      // exactly how verify:cross shipped in 530a2e39 with no scripts/verify/cross.ts beside it. The gate that
      // exists to catch a command that cannot launch could not see the one case where the command launches for
      // the author alone.
      if (!existsSync(join(root, p))) out.push({ name, path: p })
      else if (!trackedSet.has(p)) out.push({ name, path: `${p} (untracked — dead in a fresh clone)` })
    }
  }
  return out.sort((a, b) => a.path.localeCompare(b.path) || a.name.localeCompare(b.name))
}

/**
 * A COMMENT THAT SAYS "SEE X() BELOW" MUST NAME SOMETHING THAT IS BELOW.
 *
 * The quantum index pointed at manifestRealityFold() for seventeen rows' worth of evidence. There is
 * no such function; the fold is driftDetectionMeasuresRatherThanDeclares(). A rename rewrote the
 * declaration and every call, which is what a rename does, and left the one place that names it in
 * prose — where no compiler, and until now no gate, looks. The reader follows the pointer, finds
 * nothing, and has no way to tell whether the evidence moved or never existed.
 *
 * ONLY SELF-REFERENCES, because only they are decidable here. An identifier written with empty
 * parentheses and followed by a direction word says the thing is in THIS file, so this file either
 * defines it or the sentence is wrong. The two forms are not spelled out in this comment: the first
 * version spelled them and the gate then reported its own explanation as two counterexamples, which
 * is the third time today a check in this tree has become its own subject. An identifier named with
 * no direction may live in any module, or be a browser or Node builtin, and chasing it would be the
 * vacuous repository-wide scan this gate already refuses for paths.
 */
export type DeadSelfReference = { readonly file: string; readonly line: number; readonly name: string; readonly text: string }

const DIRECTED = /\b([A-Za-z_$][A-Za-z0-9_$]*)\(\)\s+(?:below|above)\b/g

export function definesLocally(body: string, name: string): boolean {
  const n = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?:^|\\s)(?:export\\s+)?(?:async\\s+)?function\\s+${n}\\b`, 'm').test(body)
    || new RegExp(`\\b(?:const|let|var)\\s+${n}\\b`).test(body)
    || new RegExp(`^\\s*(?:async\\s+)?${n}\\s*\\(`, 'm').test(body)
}

export function findDeadSelfReferences(root: string = process.cwd()): DeadSelfReference[] {
  const out: DeadSelfReference[] = []
  const walk = (rel: string) => {
    let entries
    try { entries = readdirSync(join(root, rel), { withFileTypes: true }) } catch { return }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const p = rel ? `${rel}/${e.name}` : e.name
      if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== 'receipts' && e.name !== 'dist') walk(p); continue }
      if (!/\.(ts|mts|vue)$/.test(e.name)) continue
      const body = readFileSync(join(root, p), 'utf8')
      body.split('\n').forEach((ln, i) => {
        if (!/^\s*(\*|\/\/|\/\*)/.test(ln)) return // prose only: a comment line, not code
        for (const m of ln.matchAll(DIRECTED)) {
          const name = m[1]!
          if (definesLocally(body, name)) continue
          out.push({ file: p, line: i + 1, name, text: ln.trim().slice(0, 110) })
        }
      })
    }
  }
  walk('src'); walk('scripts'); walk('.vitepress')
  return out
}

export function assertPathsResolve(): void {
  everyRatchet(() => {
    // SCRIPTS FIRST: the strings ratchet below throws on regression, and a throw must not hide
    // the one measurement whose floor is zero.
    const deadScripts = findDeadScriptPaths()
    for (const d of deadScripts.slice(0, 12)) console.log(`  ${d.name}  -> ${d.path}`)
    if (deadScripts.length > 12) console.log(`  ...and ${deadScripts.length - 12} more`)
    console.log(decided('paths.dead-scripts', deadScripts.length, { evidence: () => deadScripts.map((d) => `${d.name} -> ${d.path}`) }))

    const deadRefs = findDeadSelfReferences()
    for (const r of deadRefs) console.log(`  ${r.file}:${r.line}  ${r.name}() — named as being in this file, defined nowhere in it`)
    console.log(decided('paths.dead-self-references', deadRefs.length, { evidence: () => deadRefs.map((r) => `${r.file}:${r.line}  ${r.name}()  ${r.text}`) }))

    const dead = findDeadPaths()
    const byExt = new Map<string, number>()
    for (const d of dead) {
      const ext = d.path.split('.').pop() ?? '?'
      byExt.set(ext, (byExt.get(ext) ?? 0) + 1)
    }
    // THE EVIDENCE PRINTS BEFORE THE RATCHET, BECAUSE THE RATCHET THROWS.
    //
    // This listed the dead paths AFTER `ratchet(...)`, so on the one occasion the listing matters — a
    // regression — the throw happened first and the list never printed. The gate reported "52, above
    // the recorded 51" and then destroyed the only thing that says WHICH path is the 52nd. That
    // happened today: identifying it took reconstructing the state by hand, twice, against a gate
    // that already knew the answer and refused to say it before dying.
    console.log(`  by extension: ${[...byExt].map(([e, n]) => `${e}=${n}`).join(' ')}`)
    // TWELVE IS A SAMPLE FOR THE PASSING CASE ONLY. When the ratchet breaks it prints the FULL list
    // itself, from the evidence thunk below — so this listing no longer has to guess how much to show,
    // and the `recordedFloor` lookup that used to widen it here is gone. One mechanism, not two.
    for (const d of dead.slice(0, 12)) console.log(`  ${d.path}  <- ${d.citedBy[0]}${d.citedBy.length > 1 ? ` (+${d.citedBy.length - 1})` : ''}`)
    if (dead.length > 12) console.log(`  ...and ${dead.length - 12} more`)
    console.log(ratchet('paths.dead-strings', dead.length, { evidence: () => dead.map((d) => `${d.path}  <- ${d.citedBy.join(', ')}`) }))
  })
}
