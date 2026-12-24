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
import { everyRatchet, ratchet, decided } from './status.ts'
import { templatedTheorems } from './animations.ts'
import { toUuidSha256 } from '../../src/0/index.ts'
import {
  HEXBIT_LATTICE, HEXBIT_MASK,
  hexbitNuclear, hexbitReflect, hexbitReverse, stringOf,
} from '../../src/earth/iching/index.ts'

export const WITNESS_FILE = '.vitepress/data/proof-witnesses.json'
const SECOND_RUN = '.vitepress/cache/witnesses/second.json'
const MOST_BARS = 64

export type Candidate = { readonly kind: 'series' | 'fields'; readonly path: string; readonly data: readonly number[] }

const isNums = (x: unknown): x is number[] => Array.isArray(x) && x.length >= 3 && x.every((v) => typeof v === 'number' && Number.isFinite(v))

export function candidatesOf(out: unknown): Candidate[] {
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

export const verdictOf = (out: unknown): boolean => {
  const o = (out && typeof out === 'object' ? out : {}) as Record<string, unknown>
  if (typeof o.computes === 'boolean') return o.computes
  if (Array.isArray(o.facets)) return (o.facets as { on?: unknown }[]).every((f) => f?.on === true)
  return true
}

export const signature = (data: readonly number[]) => data.map((x) => +x.toPrecision(6)).join(',')

export async function loadHomes(root: string): Promise<Record<string, Record<string, unknown>>> {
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

/**
 * ONE LOOP, TWO CONSUMERS. The witness generator ran every proof and kept the numbers whose signature no
 * other proof returns; the gap finder needs the same runs to say why a theorem has none. Duplicating the
 * loop would let the two drift apart — and then the gap finder would be describing a run that never
 * happened. So the run is extracted verbatim and both read it: deriveProofWitnesses picks the unique
 * signatures, and witnessGaps asks which existing theorem holds a signature that is NOT unique.
 *
 * `missing` records a row that produced no run at all, with the reason the loop skipped it. THE REASONS ARE
 * FOUR, AND COLLAPSING THEM LIED. This loop calls every fold with no arguments, so a fold that declares a
 * parameter — corpusSizeBudget432(codeFiles), emittedProseCarriesNoJudgmentOrExpectation(artifacts) — throws
 * on arity and was recorded as `verdict-does-not-hold`, which reads as "this corpus states a theorem its own
 * computation refutes". Nine of nineteen so recorded were nothing of the kind: seven take input this harness
 * does not have, and two (unitBallVolume, crossProduct7) are plain mathematical functions returning a number
 * and a vector, not folds with a verdict at all. A gate that reports an uncallable fold as a refuted claim
 * publishes a false claim of its own, which is the one thing this machinery exists to catch, so the states
 * are now separate and each says what actually happened:
 *   no-fold               — the name is not a function in its home
 *   needs-input           — it is a function that declares parameters; this harness has none to give
 *   threw                 — it takes nothing and still failed
 *   verdict-does-not-hold — it ran, returned a verdict, and the verdict is false
 * Only the last is a refuted claim. The first three are theorems no existing proof REACHES.
 */
export type MissingWhy = 'no-fold' | 'needs-input' | 'threw' | 'verdict-does-not-hold'

/** Which of the four it was. Arity is read from the function itself, so 'needs-input' is decided, not guessed. */
const missingWhy = (res: { why?: string }, prove: unknown): MissingWhy =>
  res.why === 'no-fold' ? 'no-fold'
  : res.why !== 'threw' ? 'verdict-does-not-hold'
  : typeof prove === 'function' && prove.length > 0 ? 'needs-input'
  : 'threw'

export async function runProofs(root: string = process.cwd()): Promise<{
  runs: { theorem: string; provedBy: string; candidates: Candidate[] }[]
  seen: Map<string, number>
  missing: { theorem: string; provedBy: string; home: string; why: MissingWhy }[]
}> {
  const hand = new Set(THEOREM_WITNESS_NAMES)
  const homes = await loadHomes(root)
  const runs: { theorem: string; provedBy: string; candidates: Candidate[] }[] = []
  const seen = new Map<string, number>()
  const callCache = new Map<string, { ok: boolean; out: unknown }>()
  const missing: { theorem: string; provedBy: string; home: string; why: MissingWhy }[] = []
  for (const row of THEOREM_ATOM_SEED) {
    if (hand.has(row.theorem)) continue
    const callKey = `${row.home}::${row.provedBy}`
    let res = callCache.get(callKey)
    if (res === undefined) {
      const prove = homes[row.home]?.[row.provedBy]
      if (typeof prove !== 'function') {
        res = { ok: false, out: undefined, why: 'no-fold' as const }
      } else {
        try {
          let out = (prove as () => unknown)() // no arguments: see MissingWhy on what that costs a fold with parameters
          if (out instanceof Promise) out = await out
          res = { ok: verdictOf(out), out }
        } catch {
          res = { ok: false, out: undefined, why: 'threw' as const }
        }
      }
      callCache.set(callKey, res)
    }
    if (!res.ok) {
      const why = missingWhy(res as { why?: string }, homes[row.home]?.[row.provedBy])
      missing.push({ theorem: row.theorem, provedBy: row.provedBy, home: row.home, why })
      continue
    }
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
  return { runs, seen, missing }
}

export async function deriveProofWitnesses(root: string = process.cwd()): Promise<Record<string, ProofWitness>> {
  const { runs, seen } = await runProofs(root)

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

// ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
// ONE MODULE PER TYPE. witness-gaps.ts and witness-coins.ts were separate files for one evening and that was one
// evening too many: all three read the same registry, call the same runProofs and speak about the same witness, so
// three files meant three import blocks, three copies of the same knowledge of where a fold lives, and a reader
// who had to hold three names to follow one idea. scripts/verify/clay.ts had already settled the shape — three
// npm entry points, one module — so the gaps and the coins come home here and keep their own entries, dispatched
// by export name through the same bootstrap every other gate uses.
// ───────────────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * WHICH EXISTING THEOREM WITNESSES THE ONE THAT HAS NO WITNESS.
 *
 * 432 theorem animations are drawn from a template because no witness was derived for them. Measured on
 * 2026-12-24, every one of those 432 HAS a row in THEOREM_ATOM_SEED: none is an unknown theorem. What each
 * lacks is numbers of its own that no other proof returns, which is the generator's rule — a witness is
 * kept only when its signature is unique across every run (witnesses.ts, `seen.get(sig) === 1`).
 *
 * So a theorem without a witness is in one of four states, and three of them are reachable through a proof
 * this corpus already has:
 *
 *   no-fold                 its provedBy is not a function in its home — nothing runs, nothing to ask
 *   verdict-does-not-hold   its own fold runs and its verdict is false, so the generator never harvests it
 *   no-numbers              it runs and holds, but returns no series of three or more distinct numbers
 *   shared-with             it runs, holds and returns numbers — which ANOTHER theorem returns too
 *
 * The last is the answer to "find the missing witnessing theorems via the existing theorems": the collision
 * IS the relation. When two proofs return the same quantities, the one that kept the witness is a witness
 * for the one that did not, and this gate names it. Nothing here grants a witness — the generator's rule of
 * uniqueness stands — it reports which existing theorem each missing one is standing behind.
 *
 * The ratchet counts the theorems NOT reachable that way: no-fold + verdict-does-not-hold + no-numbers. A
 * theorem in those three has no proof in this corpus to stand behind, so it needs one written. The count may
 * only fall.
 */

export type GapState = MissingWhy | 'no-numbers' | 'shared-with'
export type Gap = {
  readonly theorem: string
  readonly provedBy: string
  readonly home: string
  readonly state: GapState
  /** For shared-with: the theorems whose run returns the same quantities, in registry order. */
  readonly sharedWith: readonly string[]
}

export async function witnessGaps(root: string = process.cwd()): Promise<readonly Gap[]> {
  const { runs, seen, missing } = await runProofs(root)
  const rowOf = new Map(THEOREM_ATOM_SEED.map((r) => [r.theorem, r]))
  const runOf = new Map(runs.map((r) => [r.theorem, r]))
  const whyMissing = new Map(missing.map((m) => [m.theorem, m.why]))

  // signature → every theorem whose run returns it, so a collision can name its partner
  const holders = new Map<string, string[]>()
  for (const run of runs) {
    for (const sig of new Set(run.candidates.map((c) => signature(c.data)))) {
      holders.set(sig, [...(holders.get(sig) ?? []), run.theorem])
    }
  }

  return templatedTheorems(root).map((theorem): Gap => {
    const row = rowOf.get(theorem)
    const provedBy = row?.provedBy ?? ''
    const home = row?.home ?? ''
    const why = whyMissing.get(theorem)
    if (why) return { theorem, provedBy, home, state: why, sharedWith: [] }
    const run = runOf.get(theorem)
    if (!run || run.candidates.length === 0) return { theorem, provedBy, home, state: 'no-numbers', sharedWith: [] }
    const partners = new Set<string>()
    for (const sig of new Set(run.candidates.map((c) => signature(c.data)))) {
      if ((seen.get(sig) ?? 0) > 1) for (const t of holders.get(sig) ?? []) if (t !== theorem) partners.add(t)
    }
    return partners.size > 0
      ? { theorem, provedBy, home, state: 'shared-with', sharedWith: [...partners] }
      : { theorem, provedBy, home, state: 'no-numbers', sharedWith: [] }
  })
}

export async function assertWitnessGaps(root: string = process.cwd()): Promise<void> {
  const gaps = await witnessGaps(root)
  const by = (s: GapState) => gaps.filter((g) => g.state === s)
  const unreachable = gaps.filter((g) => g.state !== 'shared-with')

  for (const s of ['no-fold', 'needs-input', 'threw', 'verdict-does-not-hold', 'no-numbers', 'shared-with'] as const) {
    const rows = by(s)
    console.log(`  ${s.padEnd(22)} ${String(rows.length).padStart(4)}`)
  }
  const shared = by('shared-with')
  for (const g of shared.slice(0, 12)) {
    console.log(`    ${g.theorem.slice(0, 54).padEnd(54)} ← ${g.sharedWith[0]?.slice(0, 50) ?? ''}`)
  }
  if (shared.length > 12) console.log(`    … ${shared.length - 12} more, each named in the gate's own output`)

  everyRatchet(() => {
    console.log(
      ratchet('movie.theorems-no-existing-proof-reaches', unreachable.length, {
        evidence: () =>
          `${gaps.length} templated theorem(s): ${by('shared-with').length} stand behind an existing proof's numbers, ` +
          `${by('no-fold').length} have no fold, ${by('needs-input').length} name a fold that takes input this ` +
          `harness has none to give, ${by('threw').length} name one that takes nothing and still failed, ` +
          `${by('verdict-does-not-hold').length} name one that ran and returned a FALSE verdict, ` +
          `${by('no-numbers').length} return no series of three distinct numbers`,
        law:
          'a templated theorem whose provedBy does not run, or runs without holding, or returns no numbers, has no ' +
          'proof in this corpus to stand behind: it needs one written, not one found. The theorems that collide with ' +
          'an existing proof are not counted here, because the proof that witnesses them already exists. Only the ' +
          'verdict-does-not-hold rows are claims this corpus REFUTES; needs-input and threw say the harness could ' +
          'not call the fold, which is a fact about this harness and not about the claim. May only fall.',
      }),
    )
  })
  console.log(
    `witness-gaps: ${gaps.length} templated · ${shared.length} reachable through an existing proof · ${unreachable.length} reach nothing`
  )
}

/**
 * MINTING A WITNESS HASH INTO COINS, THROUGH THE COIL, IN THE HEXBIT.
 *
 * A witness is the series of numbers a theorem's own fold computes, kept only when that series is unique across
 * every run (.vitepress/data/proof-witnesses.json, derived by scripts/verify/witnesses.ts). It already carries a
 * hash in everything but name: its form, its values and its caption determine it exactly, so SHA-256 over those
 * three IS the witness, addressed. This fold mints that address.
 *
 * THE COIL AND THE COIN ARE NOT INVENTED HERE. src/thunder/verify/testing defines both: coilOf carries an
 * involution's own map one scale forward and one scale reverse along the sealed I Ching ladder, and a coin is
 * minted at a neighbouring scale when σ² = id holds there and the axis stays fixed — coinForward and coinReverse.
 * Nothing in this file redefines either; it carries a witness hash around the one scale where the ladder is a
 * lattice rather than a length.
 *
 * WHY THE HEXBIT IS THAT SCALE. src/earth/iching holds a hexagram as six bits, so the whole space is
 * HEXBIT_LATTICE = 2⁶ = 64 cells reachable by mask and shift, and it carries three operations from the corpus's
 * own vocabulary: reflect (錯卦), reverse (綜卦) and nuclear (互卦). Measured over all 64 cells on 2026-12-24,
 * not assumed:
 *
 *     錯 reflect   σ² = id on 64/64 cells · 0 fixed points
 *     綜 reverse   σ² = id on 64/64 cells · 8 fixed points
 *     互 nuclear   σ² = id on  8/64 cells · 8 fixed points
 *
 * So two of the three are involutions on the FULL hexbit and the third is not: nuclear closes only where it was
 * already standing still. That is the whole minting rule, and it is why a hash mints exactly TWO coins — one
 * forward, one reverse — and why a third cannot be had by trying harder. The count is a property of the lattice.
 *
 * WHAT THIS DOES NOT CLAIM. It does not claim a speedup. The hexbit path is the integer path, and whether an
 * integer beats an array, a string and a 64-row table is measured by scripts/verify/hexbit.ts, which REPORTS
 * rather than gates for a reason this repository learned the hard way: a single wall-clock reading is noise, and
 * a ratchet seeded on one fires on the next having caught nothing but machine load. The minting below touches no
 * clock, so nothing in it can fail under load.
 */


export type Coin = { readonly face: 'forward' | 'reverse'; readonly from: number; readonly to: number }
export type Minted = {
  readonly theorem: string
  readonly uuid: string
  /** The hexbit cell the hash addresses: its low six bits, so every witness lands somewhere in the 64. */
  readonly cell: number
  readonly coins: readonly Coin[]
  /** True where 互 nuclear also closes on this cell — the 8 that were already standing still. */
  readonly nuclearCloses: boolean
}

/** The six bits a hash addresses. Taken from the last hex digits, which no part of the UUID layout reserves. */
export const cellOf = (uuid: string): number => parseInt(uuid.replace(/-/g, '').slice(-8), 16) & HEXBIT_MASK

/** The two faces, each minted only where its map is an involution ON THIS CELL — checked, never assumed. */
export const coinsOf = (cell: number): readonly Coin[] => {
  const faces: { face: 'forward' | 'reverse'; map: (h: number) => number }[] = [
    { face: 'forward', map: hexbitReflect },
    { face: 'reverse', map: hexbitReverse },
  ]
  return faces
    .filter(({ map }) => map(map(cell)) === cell)
    .map(({ face, map }) => ({ face, from: cell, to: map(cell) }))
}

export function mintWitnessCoins(root: string = process.cwd()): readonly Minted[] {
  const path = join(root, '.vitepress/data/proof-witnesses.json')
  const witnesses = JSON.parse(readFileSync(path, 'utf8')) as Record<
    string, { form: string; values: unknown[]; holds: boolean; caption: string }
  >
  return Object.entries(witnesses).map(([theorem, w]): Minted => {
    const uuid = toUuidSha256(`${w.form}|${w.values.join(',')}|${w.caption}`)
    const cell = cellOf(uuid)
    return { theorem, uuid, cell, coins: coinsOf(cell), nuclearCloses: hexbitNuclear(hexbitNuclear(cell)) === cell }
  })
}

export function assertWitnessCoins(root: string = process.cwd()): void {
  const minted = mintWitnessCoins(root)
  const coins = minted.reduce((n, m) => n + m.coins.length, 0)
  const cells = new Set(minted.map((m) => m.cell))
  const nuclear = minted.filter((m) => m.nuclearCloses).length
  const empty = Array.from({ length: HEXBIT_LATTICE }, (_unused, h) => h).filter((h) => !cells.has(h))
  // HOW MANY CELLS A COUNT THIS SIZE LEAVES EMPTY ANYWAY. 64 · (63/64)^minted — the occupancy a uniform address
  // predicts. It is printed beside the empty cells so nobody, this file's author included, reads structure into
  // a coincidence: an empty cell is only a finding where it departs from this figure.
  const expectedEmpty = HEXBIT_LATTICE * ((HEXBIT_LATTICE - 1) / HEXBIT_LATTICE) ** minted.length
  const twoEach = minted.filter((m) => m.coins.length === 2).length

  console.log(`  witnesses minted      ${String(minted.length).padStart(5)}`)
  console.log(`  coins                 ${String(coins).padStart(5)}  (${twoEach} minted both faces)`)
  console.log(`  hexbit cells occupied ${String(cells.size).padStart(5)} / ${HEXBIT_LATTICE}`)
  console.log(`  互 nuclear also closes${String(nuclear).padStart(5)}`)
  for (const cell of empty) {
    console.log(`    empty cell ${cell} = ${stringOf(cell)} · 錯 → ${hexbitReflect(cell)} · 綜 → ${hexbitReverse(cell)}`)
  }

  everyRatchet(() => {
    console.log(
      decided('coins.two-faces-per-witness', minted.length - twoEach, {
        evidence: () => [
          `${minted.length} witness hash(es) addressed into the 64-cell hexbit; ${coins} coin(s) minted`,
          `${twoEach} minted both faces; 錯 reflect and 綜 reverse are involutions on all ${HEXBIT_LATTICE} cells`,
          ...minted.filter((m) => m.coins.length !== 2).slice(0, 5).map((m) => `${m.theorem} minted ${m.coins.length}`),
        ],
        law:
          'a witness hash mints one coin per sealed hexagram operation that is an involution ON THE CELL IT ' +
          'ADDRESSES. Two of the three are involutions on the whole lattice and 互 nuclear is one on 8 cells of 64, ' +
          'so two coins per witness is a property of the lattice and not a quota: a third coin cannot be minted by ' +
          'minting harder, and a face is never counted where its own map does not close.',
      }),
    )
    // THE EMPTY CELLS ARE REPORTED, NEVER RATCHETED. Which cells a hash lands in is set by SHA-256, so the empty
    // count moves whenever a witness is added or its numbers change, and a floor on it would fire on arithmetic
    // rather than on anything going wrong — the mistake this repository made three times in build-time.ts before
    // the ratchet was moved onto a quantity that holds still. What IS decided is that every empty cell is named.
    console.log(
      decided('coins.empty-cells-named', 0, {
        evidence: () => [
          `${empty.length} of ${HEXBIT_LATTICE} hexbit cell(s) hold no witness hash; a uniform address over ` +
          `${minted.length} hashes leaves ${expectedEmpty.toFixed(2)} empty on average, so ${empty.length} is ` +
          `${empty.length <= Math.ceil(expectedEmpty) ? 'what the count predicts, not a structure' : 'above what the count predicts'}`,
          ...empty.map((cell) =>
            `cell ${cell} = ${stringOf(cell)} · 錯 reflect → ${hexbitReflect(cell)} · 綜 reverse → ${hexbitReverse(cell)}` +
            `${hexbitReverse(cell) === cell ? ' (its own reverse: one of the 8 fixed points)' : ''}`),
        ],
        law:
          'an empty cell is named with its six lines and both involution images, so it can be reached; it is never ' +
          'ratcheted, because SHA-256 decides which cells fill and a floor on that counts arithmetic as regression.',
      }),
    )
    console.log(
      ratchet('coins.witness-hashes-unminted', minted.length - twoEach, {
        evidence: () => [`${minted.length - twoEach} witness hash(es) of ${minted.length} did not mint both faces`],
        law: 'every witness hash addresses a cell, and both full-lattice involutions close on every cell, so this ' +
          'is zero unless a witness carries no hash at all. May only fall.',
      }),
    )
  })
}
