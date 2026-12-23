/**
 * EVERY .lean FILE MUST COMPILE, WITH NO `sorry`.
 *
 * Three Lean files sat in this repository for months carrying claims like "Status: All
 * theorems compile without errors". None of them compiled: each began `import Mathlib`,
 * which is not installed, so `lean` stopped at line 6 every time. Nothing ran them, so the
 * header was never contradicted — the same shape as the drift detector that declared itself
 * synced and the verifier that returned true for every input.
 *
 * They could not have compiled as written either: one used a term (`ProtectionStrength :
 * ℝ := 0.91`) as a field TYPE, and eight "theorems" asserted `≈`, which the file never
 * defines. And four "theorems" in another projected their own hypothesis — `extraction` was
 * DEFINED as a conjunction and each proof was `exact h.1`, `h.2.1`, … The Lean spelling of
 * `const x = 7` proved by `x === 7`.
 *
 * The corpus's actual claims are arithmetic over Nat and Int, so they are DECIDABLE and need
 * no library: `by decide` checks them in the kernel in well under a second. This gate runs
 * the real compiler over every .lean file and fails on a non-zero exit or a `sorry`.
 */

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative } from 'node:path'

const SKIP = new Set(['node_modules', 'cache', 'dist', '.git', '.temp', 'worktrees'])

export type LeanResult = { file: string; ok: boolean; sorries: number; ms: number; error: string; timedOut: boolean; sealed?: boolean }

/** Lean comments: `-- line` and nested `/- block -/`. Stripped before scanning for `sorry`. */
export function stripLeanComments(text: string): string {
  let out = ''
  let depth = 0
  for (let i = 0; i < text.length; i += 1) {
    if (text.startsWith('/-', i)) { depth += 1; i += 1; continue }
    if (depth > 0 && text.startsWith('-/', i)) { depth -= 1; i += 1; continue }
    if (depth > 0) continue
    if (text.startsWith('--', i)) { while (i < text.length && text[i] !== '\n') i += 1; out += '\n'; continue }
    out += text[i]
  }
  return out
}

/**
 * A .lean FILE INSIDE A LAKE PACKAGE IS NOT COMPILED BY BARE `lean`. src/heaven/compute is also a Lake
 * package (lakefile.toml, its own lean-toolchain pinned to the Sparkle HDL's Lean) whose files begin
 * `import Sparkle`; bare `lean` from the repository root cannot resolve that import and elan would hand it
 * the machine-default toolchain besides. Both facts are answered by one move: run `lake env lean` WITH THE
 * PACKAGE DIRECTORY AS CWD, after `lake build` has produced the package's own oleans. Elan picks the
 * toolchain by cwd, lake supplies LEAN_PATH. Files outside any package keep the bare compiler.
 */
export function lakePackageOf(file: string, stopAt: string): string | null {
  let dir = dirname(file)
  while (dir.startsWith(stopAt) && dir !== stopAt) {
    if (existsSync(join(dir, 'lakefile.toml')) || existsSync(join(dir, 'lakefile.lean'))) return dir
    dir = dirname(dir)
  }
  return null
}

const builtPackages = new Set<string>()

/**
 * THE TOOLCHAIN PROBE BELONGS AT THE SPAWN SITE, NOT AT ONE CALLER.
 *
 * assertLeanCompiles was taught to probe `lake` as well as `lean`, and it skipped correctly — the CI log
 * shows `lean and lake not on PATH — NOT MEASURED`. Twenty seconds later verify:axioms died on
 * `spawnSync lake ENOENT` anyway, because axioms.ts imports axiomFreedom, axiomFreedom calls leanCommand,
 * and leanCommand runs `lake build` with nothing in front of it. Guarding the caller I could see left
 * every other caller of the same chokepoint unguarded — which is the hand-list defect in another costume:
 * the fix described one route and the spawn had two.
 *
 * So the question is asked where the process is actually started, and every caller inherits the answer.
 */
export function leanToolchainMissing(): string[] {
  return (['lean', 'lake'] as const).filter((cmd) => {
    try { execFileSync(cmd, ['--version'], { stdio: 'pipe' }); return false } catch { return true }
  })
}

/**
 * A GIT HOOK EXPORTS GIT_DIR. pre-push run from a worktree handed lake this repository's GIT_DIR; lake's own
 * `git` calls in .lake/packages/sparkle then read THIS repository's remote, printed "sparkle: URL has changed",
 * deleted the package and died, so verify:lean was red in the hook and green by hand. Lake keeps its packages'
 * repositories itself, so it runs without the variables git names as repository-local (`--local-env-vars`).
 */
let lakeEnvHeld: NodeJS.ProcessEnv | undefined
function lakeEnv(): NodeJS.ProcessEnv {
  if (lakeEnvHeld) return lakeEnvHeld
  let local: string[] = []
  try { local = execFileSync('git', ['rev-parse', '--local-env-vars'], { encoding: 'utf8', stdio: 'pipe' }).split('\n').filter(Boolean) } catch { local = [] }
  const env = { ...process.env }
  for (const name of local) delete env[name]
  return (lakeEnvHeld = env)
}

function leanCommand(file: string, root: string): { readonly cmd: string; readonly args: (extra: string) => string[]; readonly cwd: string; readonly env: NodeJS.ProcessEnv } {
  const pkg = lakePackageOf(file, join(root, 'src'))
  if (!pkg) return { cmd: 'lean', args: (f) => [f], cwd: root, env: process.env }
  const missing = leanToolchainMissing()
  if (missing.length > 0) throw new Error(`lean-toolchain-missing: ${missing.join(' and ')}`)
  if (!builtPackages.has(pkg)) {
    execFileSync('lake', ['build'], { cwd: pkg, env: lakeEnv(), stdio: 'pipe', timeout: 900_000 })
    builtPackages.add(pkg)
  }
  return { cmd: 'lake', args: (f) => ['env', 'lean', f], cwd: pkg, env: lakeEnv() }
}

function leanFiles(root: string): string[] {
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
        if (!SKIP.has(entry) && !entry.startsWith('.')) walk(p)
      } else if (entry.endsWith('.lean')) out.push(p)
    }
  }
  walk(join(root, 'src'))
  return out.sort()
}

/**
 * A THEOREM PROVES ITSELF WHEN IT DEPENDS ON NO AXIOM. `by decide` reduces the proposition in
 * the kernel to `True`, so the proof is the computation and nothing is assumed. Lean reports
 * this exactly: `#print axioms T` prints "does not depend on any axioms" or lists what it
 * leans on (propext, Classical.choice, sorryAx). The involution proofs are all the first kind
 * — 41 theorems, zero axioms — which is the checkable meaning of "the theorems prove
 * themselves", and it is strictly stronger than compiling green: a proof can compile and still
 * rest on Classical.choice or, worse, sorryAx, which `#print axioms` would surface and a plain
 * compile would not.
 */
export function axiomFreedom(file: string, root: string = process.cwd()): { total: number; axiomFree: number; standardOnly: number; standardUse: Record<string, number>; dependent: string[]; byTheorem?: Record<string, string[]>; notMeasured?: boolean } {
  const text = readFileSync(file, 'utf8')
  // A toolchain that is absent has said NOTHING about the axioms, which is not the same as zero axioms —
  // the caller prints the skip and makes no claim, exactly as verify:lean does.
  if (leanToolchainMissing().length > 0) return { total: 0, axiomFree: 0, standardOnly: 0, standardUse: {}, dependent: [], notMeasured: true }
  const via = leanCommand(file, root)
  // DIGITS ARE PART OF A NAMESPACE. This read [A-Za-z.]+, so `namespace Wave57` parsed as `Wave`, every
  // probe line asked for `Wave.first_descent_is_six`, lean answered unknownIdentifier seven times, the
  // call threw, and the gate reported 0/7 PROVE THEMSELVES. All seven do. The gate could not ask, and
  // printed the answer as no — the same substitution this file's timeout branch exists to refuse, made
  // one line higher up by a character class.
  const ns = (text.match(/^namespace\s+([A-Za-z0-9_.]+)/m) ?? [])[1] ?? ''
  const names = [...text.matchAll(/^theorem\s+([A-Za-z0-9_]+)/gm)].map((m) => m[1]!)
  if (!names.length) return { total: 0, axiomFree: 0, standardOnly: 0, standardUse: {}, dependent: [] }
  const probe = `${text}\n${names.map((n) => `#print axioms ${ns ? ns + '.' : ''}${n}`).join('\n')}\n`
  // THE PROBE GETS ITS OWN DIRECTORY. This wrote into .vitepress/cache, which VitePress owns and
  // wipes: a docs:build running beside verify:all deleted the directory between two probes and the
  // gate died ENOENT mid-measurement — a green-or-red verdict lost to a race with a sibling process,
  // and 40+ stale axprobe-*.lean left behind when it did survive. A private mkdtemp cannot collide
  // with anything and is removed whether the probe succeeds or throws.
  const dir = mkdtempSync(join(tmpdir(), 'axprobe-'))
  const tmp = join(dir, `probe-${names.length}-${text.length}.lean`)
  writeFileSync(tmp, probe)
  let out = ''
  try {
    out = execFileSync(via.cmd, via.args(tmp), { cwd: via.cwd, env: via.env, stdio: 'pipe', timeout: 300_000 }).toString()
  } catch (e) {
    out = `${(e as { stdout?: Buffer }).stdout?.toString() ?? ''}`
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
  const axiomFree = (out.match(/does not depend on any axioms/g) ?? []).length
  // AND IT MUST NOT BE ABLE TO HAPPEN QUIETLY AGAIN. If the probe named a constant lean does not know,
  // the answers are missing rather than negative, and reporting 0 axiom-free would be a claim about
  // mathematics drawn from a spelling mistake.
  if (/unknownIdentifier|unknown constant/.test(out)) {
    throw new Error(
      `axiom probe for ${file} asked about constants lean does not know (namespace parsed as '${ns}') — ` +
      `NOT MEASURED, not a finding. ${(out.match(/Unknown constant `[^`]+`/g) ?? []).slice(0, 3).join(', ')}`
    )
  }
  const deps = [...out.matchAll(/'([^']+)' depends on axioms: \[([^\]]*)\]/g)]
  // TWO CLASSES, NOT ONE NUMBER. A `decide` proof reduces a finite proposition to a Boolean
  // computation and invokes no lemma, so it depends on nothing — that is what "the theorems prove
  // themselves" has always meant here. A GENERAL theorem cannot do that: it quantifies over a type, so
  // it must reason, and Lean's own core arithmetic reasons through propext — Int.add_assoc and
  // Int.sub_self both depend on it, measured, not assumed. Averaging the two into one figure would
  // either bar the corpus from ever stating a general theorem or quietly weaken a claim it makes
  // loudly. propext is one of Lean's three foundational axioms and says nothing about involutions.
  // Quot.sound joins it (2026-09-14): core's integer DIVISION lemmas rest on it — Int.mul_ediv_cancel_left,
  // measured — so reading the genus back from χ(g) at every g, or undoing a boost for all integers, carries
  // [propext, Quot.sound]. Both are foundational and neither is classical. Classical.choice and sorryAx are
  // different animals and still fail below.
  const STANDARD = ['propext', 'Quot.sound']
  const axiomsOf = (m: RegExpMatchArray) => m[2]!.split(',').map((a) => a.trim()).filter(Boolean)
  const standard = deps.filter((m) => axiomsOf(m).every((a) => STANDARD.includes(a)))
  const standardUse: Record<string, number> = {}
  for (const m of standard) for (const a of axiomsOf(m)) standardUse[a] = (standardUse[a] ?? 0) + 1
  const dependent = deps
    .filter((m) => /sorryAx|Classical\.choice/.test(m[2]!))
    .map((m) => `${m[1]} (${m[2]})`)
  // WHAT EACH THEOREM RESTS ON, KEPT — NOT ONLY HOW MANY. The probe has always been told this, one line per theorem,
  // and returned three counts; the names were thrown away. So every reader downstream — the deposit plans, the
  // LaTeX proof lines, the /lean pages — had to say one sentence of all theorems, and the sentence they said
  // ("axiom-free") was false of every general one. A measurement nobody could read, one field short.
  const strip = (qualified: string) => (ns && qualified.startsWith(`${ns}.`) ? qualified.slice(ns.length + 1) : qualified)
  const byTheorem: Record<string, string[]> = {}
  for (const m of out.matchAll(/'([^']+)' does not depend on any axioms/g)) byTheorem[strip(m[1]!)] = []
  for (const m of deps) byTheorem[strip(m[1]!)] = axiomsOf(m).sort()
  return { total: names.length, axiomFree, standardOnly: standard.length, standardUse, dependent, byTheorem }
}

// ---- THE SEAL, PER FILE: a proof's check depends on its text and on what it imports, and on nothing else ----
//
// "Slow means hex is a wrap." This compiled 1,016 files on every run (178 s) while almost none had changed. A file's KEY is
// the hex of its own text and of every file its `import` lines resolve to inside its package, transitively; a file whose key
// equals the one recorded at its last clean check is reproduced — named as sealed, never as freshly compiled — and its axiom
// probe with it. A changed import changes the key of every file that imports it. VERIFY_FRESH=1 compiles everything.
const LEAN_SEALS = join(process.cwd(), 'scripts', 'verify', 'receipts', 'reads', 'lean-files.json')
type AxiomReport = { total: number; axiomFree: number; standardOnly: number; standardUse: Record<string, number>; dependent: string[]; byTheorem?: Record<string, string[]>; notMeasured?: boolean }
type LeanSeal = { key: string; sorries: number; axioms?: AxiomReport }
let leanSeals: Record<string, LeanSeal> = {}
function readLeanSeals(): Record<string, LeanSeal> {
  if (process.env.VERIFY_FRESH === '1') return {}
  try { return JSON.parse(readFileSync(LEAN_SEALS, 'utf8')) as Record<string, LeanSeal> } catch { return {} }
}
function writeLeanSeals(): void {
  try { mkdirSync(dirname(LEAN_SEALS), { recursive: true }); writeFileSync(LEAN_SEALS, `${JSON.stringify(leanSeals)}\n`) } catch { /* a seal that cannot be written costs one more compile, never a verdict */ }
}
const keyCache = new Map<string, string>()
/** The hex of a file and its import closure within its package. */
export function leanKey(file: string, root: string = process.cwd(), seen: Set<string> = new Set()): string {
  if (keyCache.has(file)) return keyCache.get(file)!
  if (seen.has(file)) return 'cycle'
  seen.add(file)
  const text = readFileSync(file, 'utf8')
  const h = createHash('sha384').update(text)
  const pkg = leanCommand(file, root).cwd
  for (const m of text.matchAll(/^import\s+([\w.]+)/gm)) {
    const dep = join(pkg, `${m[1]!.replace(/\./g, '/')}.lean`)
    if (dep !== file && existsSync(dep)) h.update(`\n${relative(root, dep)}:${leanKey(dep, root, seen)}`)
  }
  const key = h.digest('hex').slice(0, 16)
  keyCache.set(file, key)
  return key
}
/** The axiom probe, sealed on the same key as the compile. */
export function sealedAxioms(rel: string, root: string = process.cwd()): AxiomReport {
  const file = join(root, rel)
  const key = leanKey(file, root)
  const seal = leanSeals[rel]
  if (seal && seal.key === key && seal.axioms && !seal.axioms.notMeasured && (seal.axioms.byTheorem || seal.axioms.total === 0)) return seal.axioms
  const a = axiomFreedom(file, root)
  if (!a.notMeasured) { leanSeals[rel] = { key, sorries: seal?.key === key ? seal.sorries : 0, axioms: a }; writeLeanSeals() }
  return a
}

export function compileLean(root: string = process.cwd()): LeanResult[] {
  leanSeals = readLeanSeals()
  const results = leanFiles(root).map((file) => {
    const rel = relative(root, file)
    const key = leanKey(file, root)
    const seal = leanSeals[rel]
    if (seal && seal.key === key) return { file: rel, ok: true, sorries: seal.sorries, ms: 0, error: '', timedOut: false, sealed: true }
    const r = compileOne(file, rel, root)
    if (r.ok) leanSeals[rel] = { key, sorries: r.sorries, ...(seal?.axioms ? {} : {}) }
    return r
  })
  writeLeanSeals()
  const sealed = results.filter((r) => r.sealed).length
  if (sealed > 0) console.log(`  ${sealed} of ${results.length} lean files reproduced by seal (text and import closure unchanged) — VERIFY_FRESH=1 compiles everything`)
  return results
}

function compileOne(file: string, rel: string, root: string): LeanResult {
  return ((): LeanResult => {
    const rel = relative(root, file)
    // `sorry` admits any goal, so a file full of them compiles green and proves nothing.
    // Comments are stripped first: this counted the word in its own header prose ("no
    // `sorry`") and reported corpus.lean broken. Fourth instrument of mine to be wrong before
    // the code was — check the instrument against a known case, every time.
    const sorries = (stripLeanComments(readFileSync(file, 'utf8')).match(/(?<![\w.])sorry(?![\w])/g) ?? []).length
    const started = Date.now()
    try {
      const via = leanCommand(file, root)
      execFileSync(via.cmd, via.args(file), { cwd: via.cwd, env: via.env, stdio: 'pipe', timeout: 300_000 })
      return { file: rel, ok: sorries === 0, sorries, ms: Date.now() - started, error: '', timedOut: false }
    } catch (e) {
      const err = e as { stdout?: Buffer; stderr?: Buffer; message?: string; code?: string; signal?: string }
      const text = `${err.stdout?.toString() ?? ''}${err.stderr?.toString() ?? ''}`.trim()
      // COULD NOT ASK IS NOT THE ANSWER WAS NO. execFileSync reports a timeout as ETIMEDOUT, or by
      // killing the child with SIGTERM and leaving no diagnostic behind — and a compiler that was
      // killed has said NOTHING about the proof.
      const timedOut = err.code === 'ETIMEDOUT' || err.signal === 'SIGTERM' || /ETIMEDOUT/.test(err.message ?? '')
      return { file: rel, ok: false, sorries, ms: Date.now() - started, timedOut,
        error: (text || err.message || 'failed').split('\n').slice(0, 3).join(' · ') }
    }
  })()
}

/**
 * LEAN VERIFIES THE FILES IT IS GIVEN — the door the hooks call (owner, 2026-11-16: "let lean verify all").
 * argv: .lean paths (the Claude Code edit hook passes the one file it edited); none → the staged .lean files (pre-commit);
 * `--push` → the .lean files changed since the upstream (pre-push). Each file: the real compiler, no `sorry`, and every
 * theorem's axioms within propext and Quot.sound — Classical.choice and sorryAx refuse. Lake-package files are left to
 * verify:sparkle. Exit 2 on a refusal, so a Claude Code PostToolUse hook feeds the reason back; 0 when every file holds
 * or there is nothing to check (said, never silent).
 */
export function runLeanCheckExit(root: string = process.cwd(), argv: readonly string[] = []): number {
  const git = (...a: string[]) => { try { return execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' }) } catch { return '' } }
  const named = argv.filter((a) => a.endsWith('.lean'))
  const files = (named.length ? named : argv.includes('--push')
    ? git('diff', '--name-only', '--diff-filter=ACMR', '@{upstream}...HEAD', '--', '*.lean').split('\n')
    : git('diff', '--cached', '--name-only', '--diff-filter=ACMR', '--', '*.lean').split('\n'))
    .map((p) => p.trim()).filter(Boolean)
    .map((p) => relative(root, p.startsWith('/') ? p : join(root, p)))
    .filter((rel) => existsSync(join(root, rel)) && lakePackageOf(join(root, rel), root) === null)
  if (!files.length) { console.log('lean:check — no standalone .lean file to verify'); return 0 }
  const missing = leanToolchainMissing()
  if (missing.length) { console.error(`lean:check — NOT MEASURED: ${missing.join(', ')} not installed, so nothing was verified`); return 2 }
  const refusals: string[] = []
  for (const rel of files) {
    const r = compileOne(join(root, rel), rel, root)
    if (!r.ok) { refusals.push(`${rel}: ${r.sorries ? `${r.sorries} sorry · ` : ''}${r.timedOut ? 'compiler timed out (NOT MEASURED)' : r.error || 'does not compile'}`); continue }
    const a = axiomFreedom(join(root, rel), root)
    if (a.notMeasured) { refusals.push(`${rel}: axioms NOT MEASURED`); continue }
    const beyond = Object.entries(a.byTheorem ?? {}).filter(([, ax]) => ax.some((x) => x !== 'propext' && x !== 'Quot.sound'))
    if (beyond.length) { refusals.push(`${rel}: ${beyond.map(([n, ax]) => `${n} rests on [${ax.join(', ')}]`).join(' · ')}`); continue }
    console.log(`  ✓ ${rel}: compiles, no sorry, ${a.total} theorem(s) within propext and Quot.sound (${a.axiomFree} on no axiom at all)`)
  }
  if (refusals.length) {
    console.error(`lean:check — ${refusals.length} file(s) refused by the Lean kernel:\n  ${refusals.join('\n  ')}`)
    return 2
  }
  console.log(`lean:check — ${files.length} file(s) verified by Lean`)
  return 0
}

export function assertLeanCompiles(): void {
  // BOTH BINARIES, BECAUSE THIS PROBED ONE AND SPAWNED THE OTHER. The skip below is exactly right and
  // it asked only whether `lean` was on PATH — while leanCommand reaches for `lake`, since the corpus
  // carries Lake packages and a package needs `lake build` before `lake env lean` can resolve an import.
  // A runner with `lean` and no `lake` therefore passed the availability check and then died inside
  // compileLean with `spawnSync lake ENOENT`, which is not a refusal a proof earned: it took down
  // verify:all, and verify:all is what zenodo-publish.yml runs before it creates the release. That is
  // how a missing build tool became a failed publish, twice.
  //
  // Unmeasured is its own outcome — never silently a pass — so the skip names WHICH tool is absent
  // rather than reporting a generic one, and it still makes no claim about the mathematics.
  const missing = (['lean', 'lake'] as const).filter((cmd) => {
    try { execFileSync(cmd, ['--version'], { stdio: 'pipe' }); return false } catch { return true }
  })
  if (missing.length > 0) {
    console.log(`${missing.join(' and ')} not on PATH — NOT MEASURED in this environment, no claim made`)
    return
  }

  const results = compileLean()
  // THREE OUTCOMES, NOT TWO. A file that COMPILED WITH ERRORS and a file the compiler was KILLED on
  // are different facts, and this gate used to print both as FAIL and throw saying they "do not
  // compile or contain sorry" — a claim about mathematics, made about a proof nothing had read.
  //
  // It happened: on a loaded machine navier-stokes.lean hit the 300s wall while bsd.lean took 172s
  // and decidability.lean 207s, against well under a second each when the machine is idle. The proof
  // was fine — 0.21s of CPU on a re-run. The gate had reported a green proof as broken.
  //
  // DIRECTION OF FAILURE: still red, never silent, but with the right cause named. A timeout stops
  // the chain because unmeasured is not a pass, and it says NOT MEASURED rather than accusing the
  // proof — the same asymmetry hitsol-8d put in its secrets gate (clean / violation / inconclusive)
  // and erpax-94 in its resolver, which refuses when the registry is unreachable.
  const broken = results.filter((r) => !r.ok && !r.timedOut)
  const unmeasured = results.filter((r) => r.timedOut)
  console.log(`lean files compiled: ${results.length - broken.length - unmeasured.length}/${results.length} green, no Mathlib required`)
  for (const r of results) {
    const mark = r.ok ? 'OK  ' : r.timedOut ? 'TIME' : 'FAIL'
    console.log(`  ${mark} ${r.file.padEnd(52)} ${String(r.ms).padStart(6)}ms${r.sorries ? `  ${r.sorries} sorry` : ''}${r.error ? `  ${r.error}` : ''}`)
  }
  if (broken.length) {
    throw new Error(`${broken.length} Lean file(s) do not compile or contain sorry — a proof that does not run is not a proof`)
  }
  if (unmeasured.length) {
    throw new Error(
      `${unmeasured.length} Lean file(s) NOT MEASURED — the compiler was killed at the 300s wall before it said anything: ` +
      `${unmeasured.map((r) => r.file).join(', ')}. This is not a claim that the proof is broken; it is the absence of a claim. ` +
      `Slowest completed file this run: ${Math.max(...results.filter((r) => r.ok).map((r) => r.ms))}ms, which indicates machine load rather than a hang if it is far above normal. Re-run on an idle machine.`
    )
  }

  // AXIOM-FREEDOM — the involution proofs must prove THEMSELVES, not rest on an axiom (and
  // never on sorryAx, which would make a green file a lie). Checked only for the formal proofs.
  let totalThm = 0
  let totalFree = 0
  let totalPropext = 0
  const cheats: string[] = []
  for (const r of results) {
    // EVERY PROOFS DIRECTORY, NOT ONE. This read `pair/formal/proofs/` alone, so corpus.lean — the file
    // that carries the census and the reflection — had its axiom
    // dependencies NEVER MEASURED. It compiled green, which says nothing about what it leans on: a proof
    // can compile and still rest on Classical.choice, or on sorryAx, which would make green a lie. Asked
    // for the first time, it answers 18/18 with no axiom. Not measuring it was not evidence.
    // EVERY STANDALONE FILE, NOT ONLY THE PROOFS DIRECTORIES (2026-11-16). This read `/proofs/` alone, so the seven Clay
    // case files and the nine station files in src/1–src/9 compiled green with their axioms NEVER MEASURED: a
    // Classical.choice in riemann.lean would have passed. Only a Lake package (its own toolchain) is left to its own gate.
    if (lakePackageOf(join(process.cwd(), r.file), process.cwd()) !== null) continue
    const a = sealedAxioms(r.file)
    totalThm += a.total
    totalFree += a.axiomFree
    totalPropext += a.standardOnly
    if (a.dependent.length) cheats.push(`${r.file}: ${a.dependent.join(', ')}`)
    console.log(`  axioms ${r.file.replace('src/pair/formal/proofs/', '')}: ${a.axiomFree}/${a.total} prove themselves (0 axioms)${a.standardOnly ? `, ${a.standardOnly} general (standard axioms: ${Object.keys(a.standardUse).join(', ')})` : ''}`)
  }
  console.log(`involution proofs: ${totalFree}/${totalThm} decided by computation with NO axiom · ${totalPropext} general, proved for every value on the standard axioms propext and Quot.sound`)
  if (cheats.length) throw new Error(`Lean theorem(s) depend on sorryAx or Classical.choice: ${cheats.join(' · ')}`)
  assertLeanAxiomsFresh()
  const unaccounted = totalThm - totalFree - totalPropext
  if (unaccounted > 0) throw new Error(`${unaccounted} formal-proof theorem(s) depend on something other than propext and Quot.sound — every proof here is either decided by computation or reasons through Lean's core arithmetic, and nothing else is allowed`)
}

/**
 * THE AXIOMS OF EVERY THEOREM, WRITTEN DOWN — .vitepress/data/lean-axioms.json, derived, never authored.
 *
 * { "<file>": { "<theorem>": ["propext", "Quot.sound"] | [] } } — an empty list is the kernel's "does not depend on
 * any axioms". `npm run lean-axioms` measures and writes it; verify:lean refuses a committed file the kernel no
 * longer says. The deposit plans, the LaTeX proof lines and the /lean pages read it, so each says of ITS theorem
 * what the kernel said of that theorem. A theorem the file does not name is NOT RECORDED, and a reader must say the
 * general sentence for it rather than the strong one.
 */
export const LEAN_AXIOMS_FILE = '.vitepress/data/lean-axioms.json'
export function measureLeanAxioms(root: string = process.cwd()): { text: string; files: number; theorems: number } | null {
  if (leanToolchainMissing().length > 0) return null
  leanSeals = readLeanSeals()
  const out: Record<string, Record<string, string[]>> = {}
  let theorems = 0
  for (const file of leanFiles(root)) {
    const rel = relative(root, file)
    const a = sealedAxioms(rel, root)
    if (a.notMeasured || !a.byTheorem || a.total === 0) continue
    out[rel] = Object.fromEntries(Object.entries(a.byTheorem).sort(([x], [y]) => (x < y ? -1 : x > y ? 1 : 0)))
    theorems += Object.keys(a.byTheorem).length
  }
  const sorted = Object.fromEntries(Object.entries(out).sort(([x], [y]) => (x < y ? -1 : x > y ? 1 : 0)))
  return { text: `${JSON.stringify(sorted, null, 1)}\n`, files: Object.keys(sorted).length, theorems }
}
/** npm run lean-axioms — measure and write. */
export function writeLeanAxioms(): void {
  const m = measureLeanAxioms()
  if (!m) { console.log('lean-axioms: NOT MEASURED — lean and lake are not on PATH; the file is left as it is'); return }
  mkdirSync(dirname(join(process.cwd(), LEAN_AXIOMS_FILE)), { recursive: true })
  writeFileSync(join(process.cwd(), LEAN_AXIOMS_FILE), m.text)
  console.log(`lean-axioms: ${m.theorems} theorems in ${m.files} files → ${LEAN_AXIOMS_FILE}`)
}
/** The committed list must be what the kernel says now. Called by assertLeanCompiles, which has just measured. */
export function assertLeanAxiomsFresh(): void {
  const m = measureLeanAxioms()
  if (!m) { console.log('  lean-axioms: NOT MEASURED — no toolchain'); return }
  const file = join(process.cwd(), LEAN_AXIOMS_FILE)
  const committed = existsSync(file) ? readFileSync(file, 'utf8') : ''
  if (committed !== m.text) throw new Error(`${LEAN_AXIOMS_FILE} is not what the kernel reports now (${m.theorems} theorems in ${m.files} files) — run \`npm run lean-axioms\``)
  console.log(`  lean-axioms: ${m.theorems} theorems in ${m.files} files match ${LEAN_AXIOMS_FILE}`)
}
