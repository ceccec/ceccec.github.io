/**
 * THE THEOREM WITNESSES, DERIVED — no theorem's picture is written by hand unless its hand-written one draws more.
 *
 * Every registry row names an executable proof (`provedBy`, exported from its `home`), and running it returns the numbers
 * it computed. A theorem without a hand-written witness is drawn from those numbers when they are its own: a numeric
 * series the proof returns (or a numeric column of a table it returns), else its named numeric fields. Two rules keep
 * this honest:
 * - the data must be unique to this theorem — a series many proofs return (a shared spectrum, the corpus counts) is
 *   context, and drawing it would give unrelated theorems one picture again;
 * - the proof's own verdict must hold (`computes`, else every facet on), since the picture stands for a passing proof.
 * - the data must be reproducible — it is derived in two separate processes and kept only where both agree, because a
 *   number that changes between runs (a timing, a clock) is not the proof's object.
 * Numbers scraped from prose are never used. Theorems left over keep their family template, and verify:movie counts them.
 *
 * `npm run witnesses` writes .vitepress/data/proof-witnesses.json (derived, never hand-edited); `npm run land`
 * regenerates it whenever src/ changes, and verify:witnesses refuses a file that no longer matches the proofs.
 * The homes are bundled once with esbuild from an entry written here from the registry itself, because Node's own type
 * stripping cannot load them (a type is imported without `type`) — so no list of modules is kept by hand.
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { THEOREM_ATOM_SEED } from '../../src/4/6/index.ts'
import { docsBuildTimingPath } from '../../src/pair/enforcement/script/shell/index.ts'
import { THEOREM_WITNESS_NAMES, type ProofWitness } from '../../src/thunder/waves/index.ts'

export const WITNESS_FILE = '.vitepress/data/proof-witnesses.json'
const SECOND_RUN = '.vitepress/cache/witnesses/second.json'
const MOST_BARS = 64

type Candidate = { readonly kind: 'series' | 'fields'; readonly path: string; readonly data: readonly number[] }

const isNums = (x: unknown): x is number[] => Array.isArray(x) && x.length >= 3 && x.every((v) => typeof v === 'number' && Number.isFinite(v))

function candidatesOf(out: unknown): Candidate[] {
  const found: Candidate[] = []
  const walk = (v: unknown, path: string, depth: number) => {
    if (depth > 3 || v === null || typeof v !== 'object') return
    if (isNums(v)) { found.push({ kind: 'series', path, data: v }); return }
    if (Array.isArray(v) && v.length >= 3 && v.every((r) => r && typeof r === 'object' && !Array.isArray(r))) {
      for (const k of Object.keys(v[0] as object)) {
        if (v.every((r) => typeof (r as Record<string, unknown>)[k] === 'number')) found.push({ kind: 'series', path: `${path}[].${k}`, data: v.map((r) => (r as Record<string, number>)[k]!) })
      }
    }
    const entries = Array.isArray(v) ? v.slice(0, MOST_BARS).map((x, i) => [String(i), x] as const) : Object.entries(v as Record<string, unknown>).slice(0, MOST_BARS)
    for (const [k, x] of entries) walk(x, path ? `${path}.${k}` : k, depth + 1)
  }
  walk(out, '', 0)
  found.sort((a, b) => b.data.length - a.data.length)
  if (out && typeof out === 'object' && !Array.isArray(out)) {
    const fields = Object.entries(out as Record<string, unknown>).filter(([, x]) => typeof x === 'number' && Number.isFinite(x)) as [string, number][]
    // THREE WAS A THRESHOLD, NOT A REASON, AND IT COST 100 THEOREMS THEIR OWN NUMBERS.
    //
    // Measured over the 538 theorems drawn from a template: 267 SHARE their provedBy with another theorem, so
    // one fold proves up to seven of them and its numbers cannot tell them apart — the uniqueness rule below
    // (`seen.get(signature) === 1`, "no other proof returns them") excludes those structurally, and no change
    // here reaches them. Of the 271 that solely own their fold: 100 carry two or more numeric fields, 82 carry
    // only `count`, 70 carry no number at all, 13 are not zero-argument folds (modUnits, chsh, unitBallVolume),
    // and 6 have a series that collides corpus-wide. The 100 were excluded by `>= 3` alone.
    //
    // But the count that was easy to move is the one that must NOT move: going down to ONE field would hand 82
    // theorems a "witness" that is `count`, the number of facets in their own fold — bookkeeping every fold
    // carries, identical in shape across the corpus, drawn from no proof. The ratchet would fall by 82 while
    // nothing had been drawn. Two is therefore the floor, and it is the floor for a reason and not by taste:
    // it is the smallest number that can be a picture, and every one of those 82 carries exactly one field.
    //
    // A `quantities` filter excluding `count` stood here for one revision, and perturbation retired it: with
    // the exclusion removed the derived count did not move, 244 to 244, because `fields.length >= 2` already
    // rejects a lone `count` and `count` is the only bookkeeping name there is. A guard that cannot fire is
    // the decoration this session spent the day removing, so it is not left in to look careful. If a second
    // bookkeeping field is ever added, a witness could become bookkeeping — and the caption names its fields,
    // so it would say so out loud.
    if (fields.length >= 2) {
      found.push({ kind: 'fields', path: fields.map(([k]) => k).join(', '), data: fields.map(([, x]) => x) })
    }
  }
  return found
}

const verdictOf = (out: unknown): boolean => {
  const o = (out && typeof out === 'object' ? out : {}) as Record<string, unknown>
  if (typeof o.computes === 'boolean') return o.computes
  if (Array.isArray(o.facets)) return (o.facets as { on?: unknown }[]).every((f) => f?.on === true)
  return true
}

const signature = (data: readonly number[]) => data.map((x) => +x.toPrecision(6)).join(',')

async function loadHomes(root: string): Promise<Record<string, Record<string, unknown>>> {
  const homes = [...new Set(THEOREM_ATOM_SEED.map((row) => row.home))]
  const dir = join(root, '.vitepress/cache/witnesses')
  mkdirSync(dir, { recursive: true })
  const entry = join(dir, 'entry.ts')
  writeFileSync(entry, homes.map((home, i) => `export * as h${i} from '${join(root, home, 'index.ts')}'`).join('\n') + '\n')
  const { build } = createRequire(join(root, 'package.json'))('esbuild') as typeof import('esbuild')
  const outfile = join(dir, 'homes.mjs')
  await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'error', packages: 'external', loader: { '.vue': 'empty' } })
  const mod = (await import(`${pathToFileURL(outfile).href}?t=${Date.now()}`)) as Record<string, Record<string, unknown>>
  return Object.fromEntries(homes.map((home, i) => [home, mod[`h${i}`] ?? {}]))
}

/** Run every proof once and derive the witnesses the rules allow — keyed by theorem, in registry order. */
export async function deriveProofWitnesses(root: string = process.cwd()): Promise<Record<string, ProofWitness>> {
  const hand = new Set(THEOREM_WITNESS_NAMES)
  const homes = await loadHomes(root)
/** clockLike — A WITNESS GATED ON EQUALITY MUST NOT HARVEST A CLOCK.
 *
 * challengeQuantumSpeedupWithLiveData returns Date.now() as its live input, by design: the theorem is that
 * feeding a fresh live number to the local fold yields no speedup. The harvester took it as a quantity,
 * toPrecision(6) rounded it into a ~2.78-hour bucket, and the committed witness then drifted on the CLOCK:
 * measured 2026-09-25, 1790360000000 → 1790370000000 with no code change, one field of one witness, and a
 * landing refused for it. The two independent derivations could not catch it because both ran inside the
 * same bucket and agreed — a nondeterminism check that samples twice in three hours cannot see a three-hour
 * period.
 *
 * So the filter is on the VALUE, not on the agreement: a number within a year of now is a clock reading,
 * and no theorem's substance is a clock reading. The invariant quantity this theorem actually claims is
 * liveBits = floor(log2(liveInstant)) + 1 = 41, which does not move for the next few centuries.
 * Refutable: a fold that returns a timestamp among its numbers now yields no witness rather than a witness
 * that expires. */
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000
const clockLike = (x: number): boolean => Math.abs(x - Date.now()) < ONE_YEAR_MS

  const runs: { theorem: string; provedBy: string; candidates: Candidate[] }[] = []
  const seen = new Map<string, number>()
  const callCache = new Map<string, { ok: boolean; out: unknown }>()
  for (const row of THEOREM_ATOM_SEED) {
    if (hand.has(row.theorem)) continue
    const callKey = `${row.home}::${row.provedBy}`
    let res = callCache.get(callKey)
    if (res === undefined) {
      const prove = homes[row.home]?.[row.provedBy]
      if (typeof prove !== 'function') {
        res = { ok: false, out: undefined }
      } else {
        try {
          let out = (prove as () => unknown)()
          if (out instanceof Promise) out = await out
          res = { ok: verdictOf(out), out }
        } catch {
          res = { ok: false, out: undefined }
        }
      }
      callCache.set(callKey, res)
    }
    if (!res.ok) continue
    // The clock reading is DROPPED from the series, not used to reject it: the same fold computes seven
    // quantities that do not move (liveBits, classicalSearchBits, shorLogicalQubits, slowerByBits …), and
    // throwing those away with the timestamp cost the theorem its witness and pushed it back onto a drawn
    // template — movie.theorems-drawn-from-a-template 539 → 540, which is how the first attempt announced
    // that it had removed more than the defect.
    const candidates = candidatesOf(res.out)
      .map((c) => ({ ...c, data: c.data.filter((x) => !clockLike(x)) }))
      .filter((c) => new Set(c.data).size > 1)
    runs.push({ theorem: row.theorem, provedBy: row.provedBy, candidates })
    for (const s of new Set(candidates.map((c) => signature(c.data)))) seen.set(s, (seen.get(s) ?? 0) + 1)
  }
  const witnesses: Record<string, ProofWitness> = {}
  for (const run of runs) {
    const pick = run.candidates.find((c) => seen.get(signature(c.data)) === 1)
    if (!pick) continue
    const values = pick.data.slice(0, MOST_BARS).map((x) => +x.toPrecision(6))
    const shown = pick.data.length > MOST_BARS ? `the first ${MOST_BARS} of ${pick.data.length} ` : ''
    witnesses[run.theorem] = {
      form: 'bars',
      values,
      holds: true,
      caption: pick.kind === 'series'
        ? `${shown}numbers ${run.provedBy} computes for this theorem (${pick.path || 'its result'}), drawn from its own run — no other proof returns them`
        : `the quantities ${run.provedBy} computes for this theorem (${pick.path}), drawn from its own run — no other proof returns them`,
    }
  }
  return witnesses
}

/** The second, independent derivation — run in its own process by writeProofWitnesses. */
export async function writeSecondDerivation(): Promise<void> {
  const root = process.cwd()
  writeFileSync(join(root, SECOND_RUN), JSON.stringify(await deriveProofWitnesses(root)))
}

/** npm run witnesses — derive twice in two processes, keep what both agree on, and write the file. */
export async function writeProofWitnesses(): Promise<void> {
  const root = process.cwd()
  const first = await deriveProofWitnesses(root)
  const run = spawnSync('node', ['--experimental-strip-types', 'src/pair/enforcement/script/cli/bootstrap/index.ts', 'run', 'scripts/verify/witnesses.ts', 'writeSecondDerivation'], { cwd: root, encoding: 'utf8', timeout: 1_800_000 })
  if (run.status !== 0) throw new Error(`the second derivation failed: ${(run.stderr || run.stdout || '').slice(-400)}`)
  const second = JSON.parse(readFileSync(join(root, SECOND_RUN), 'utf8')) as Record<string, ProofWitness>

  // TWO DERIVATIONS RUN BACK TO BACK AGREE ABOUT THE LAST BUILD, WHICH IS NOT AGREEMENT ABOUT src.
  //
  // The pair above catches a witness that is unstable run to run. It cannot catch one that is stable
  // for as long as the build output does not change and then moves the moment it does — and those are
  // the ones that refuse a land. Measured on this tree: all 184 committed witnesses derived, then one
  // `npm run docs:build` later exactly one did not — "robotics decoded is a feedback control loop —
  // fused: the build reports stats in realtime". Its proof reads slowBuildIsQuantumGapGate, whose gap
  // list GROWS when a docs-build timing receipt exists, and whose own facet says in as many words that
  // wall clock is a noisy sensor. A witness drawn from a noisy sensor cannot gate a commit.
  //
  // So there is a third derivation, in its own process, with the one build artefact those folds read
  // moved aside. A witness that changes when the last build's timing receipt is absent is a reading of
  // the build and not of the corpus, and it is left out with the run-to-run unstable ones. The receipt
  // is restored in a finally, so a failed derivation cannot leave the tree short a build artefact.
  const timingReceipt = docsBuildTimingPath(root)
  const stashed = `${timingReceipt}.witness-probe`
  const hadReceipt = existsSync(timingReceipt)
  if (hadReceipt) renameSync(timingReceipt, stashed)
  let third: Record<string, ProofWitness>
  try {
    const noBuild = spawnSync('node', ['--experimental-strip-types', 'src/pair/enforcement/script/cli/bootstrap/index.ts', 'run', 'scripts/verify/witnesses.ts', 'writeSecondDerivation'], { cwd: root, encoding: 'utf8' })
    if (noBuild.status !== 0) throw new Error(`the build-free derivation failed: ${(noBuild.stderr || noBuild.stdout || '').slice(-400)}`)
    third = JSON.parse(readFileSync(join(root, SECOND_RUN), 'utf8')) as Record<string, ProofWitness>
  } finally {
    if (hadReceipt) renameSync(stashed, timingReceipt)
  }

  const agrees = (theorem: string, w: ProofWitness, other: Record<string, ProofWitness>): boolean =>
    JSON.stringify(other[theorem]) === JSON.stringify(w)
  const witnesses = Object.fromEntries(Object.entries(first)
    .filter(([theorem, w]) => agrees(theorem, w, second) && agrees(theorem, w, third)))
  const unstable = Object.keys(first).filter((theorem) => !(theorem in witnesses))
  const buildBound = Object.keys(first).filter((theorem) => !(theorem in witnesses) && agrees(theorem, first[theorem]!, second))
  mkdirSync(join(root, '.vitepress/data'), { recursive: true })
  writeFileSync(join(root, WITNESS_FILE), JSON.stringify(witnesses, null, 1) + '\n')
  console.log(`witnesses: ${Object.keys(witnesses).length} theorems drawn from their own proof's numbers → ${WITNESS_FILE}` +
    (unstable.length ? ` · ${unstable.length} left out (${buildBound.length} of them read the last build, not src): ${unstable.slice(0, 4).join(' · ')}` : ''))
}

/** verify:witnesses — every committed witness must still derive exactly as committed. */
export async function assertProofWitnessesFresh(): Promise<void> {
  const root = process.cwd()
  const derived = await deriveProofWitnesses(root)
  const file = join(root, WITNESS_FILE)
  const committed = (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}) as Record<string, ProofWitness>
  const drifted = Object.keys(committed).filter((theorem) => JSON.stringify(committed[theorem]) !== JSON.stringify(derived[theorem]))
  if (drifted.length) throw new Error(`${drifted.length} committed witness(es) no longer derive as committed: ${drifted.slice(0, 5).join(' · ')} — run \`npm run witnesses\``)
  const waiting = Object.keys(derived).filter((theorem) => !(theorem in committed))
  console.log(`witnesses: all ${Object.keys(committed).length} committed witnesses derive as committed` + (waiting.length ? ` · ${waiting.length} more derive now and join at the next \`npm run witnesses\`` : ''))
}
