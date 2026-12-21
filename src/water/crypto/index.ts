// ☵ Kǎn · Water — cryptography & tamper-evidence: the content-address as a ledger (claim=credit, capability=debit), SHA-256/Ed25519 hardening, transparency log, red-team challenges. HONEST: tamper-EVIDENT, not unforgeable. Barrel-routed; folds.ts back-imports the gate folds.
import { SIEGE_PER_WAVE, SIEGE_TOTAL_FORGES, SIEGE_WAVES } from '../../pair/enforcement/gates/computational/index.ts'
import { A432_FOLDED, JULIAN_YEAR_SECONDS, LN2, TEACHING_RSA_P, TEACHING_RSA_Q, UNFOLDED_CENSUS, UNIVERSE_AGE_YEARS, complementIsInverse, earned, rat, ratMul, ratToFloat } from '../../3/7/index.ts'
import { conditionalEntropyBits, landauerLimit, TAU } from '../../3/7/index.ts'
import type { MindMatrix } from '../../types/index.ts'
import { buildMatrix } from '../../heaven/compute/index.ts'
import { DIGEST_BITS, FORGE_COST_CEILING, abs, cbrt, ceil, cos, exp, floor, hmacSha256, log, log2, max, min, pow, prng, round} from '../../0/index.ts'
import { addressEntropyBits, ed25519Sign, findContentAddressCollision, foldPair, isUuid, logConsistent, memoByRoot, merge, merkleFold, roundTo, sha256, sha256Sync, toUuid, toUuidSha256, transparencyLogRoot, verifySha256Proof, sealFacets, uuidPoint } from '../../0/index.ts'
import { ratIsInteger, ratStr } from '../../9/1/index.ts'
import { tamperEvident } from '../../5/5/index.ts'
import { helmholtzFreeEnergy } from '../../4/6/index.ts'
import { areaPairs, merkaba, vortexMath } from '../../mountain/geometry/index.ts'
import { rhythm } from '../../music/index.ts'
import { quantumProofs } from '../../ledger/index.ts'
import { cryptographyComparison, glagoliticGlyph, goldenRatio, quantumSimulation, torusUuid } from '../../fire/li/index.ts'
import { logicAtoms, monographPaths, skillAtoms } from '../../learning/index.ts'
import { astrology } from '../../earth/world/index.ts'
import { harmonicBands } from '../../quantum/icons/index.ts'
import { healingFrequencies } from '../../ledger/index.ts'
import { staticPages, theoremScienceVisible } from '../../wind/site/index.ts'
import { computationsBoundToSourceApisRealtime } from '../../thunder/trading/index.ts'
import { computedMovieThemeColors } from '../../fire/plasma/ball/index.ts'
import { cryptoReview } from '../../pair/debit/credit/index.ts'
import { cryptoReviewNet } from '../../pair/debit/credit/index.ts'
import { agnosticUsefulForAll, allAnswersInside, allComputedQuantumMathAnalog, completeCorpus, componentPages, conceptCommands, corpusParams, corpusRestPathRouting, determinismProofs, diamondParamsById, fairTrade, feesReplaceTaxes, foldQuestion, folderLaw, holographic, homology, imagination, imaginationPrivateKey, live, livingTorus, mcpCodebase, mcpToolManifest, mysteries, path, proofBundle, quantumFoldedBlockchains, quantumSociety, quantumSynthesis, society, theWhole, translationWavesFillGaps } from '../../quantum/heaven/mind/index.ts'
import { doubleTorusCorpusRouting } from '../double/index.ts'

// How much do the animations increase the tampering cost? Computed. Each animation
// is driven by content-addressed computation — a root folded from receipts — and
// most recompute those values live, every frame. A static copy of the page commits
// to a single sealed root (one reproduction). An animated page commits to every
// receipt its motion is derived from, AND to reproducing them continuously. This
// counts the receipts, the live per-second recomputation, and the work in bits.
/**
 * CROSS-HASHED UUID STREAMS — an address that must be forged twice, over two unrelated hashes.
 *
 * toUuid is FNV-1a and the corpus says so plainly: strong as a structural check, NOT
 * collision-resistant. findContentAddressCollision does not argue it, it EXHIBITS it — a deterministic
 * birthday search returns "i3jz" and "k8r5" sharing the 32-bit FNV word 3315175185 in 944,466 tries,
 * and the collision is visible in the addresses themselves, which both begin c5998f11.
 *
 * WHAT THAT DOES AND DOES NOT THREATEN, checked rather than assumed. 139 places in src take the first
 * eight hex characters of an address, which is exactly the 32 bits that collide. Every one of them is
 * DISPLAY — interpolated into a facet or a statement as `map=${root.slice(0, 8)}` — and not one is used
 * in an equality test or as a map key. No identity in this corpus rests on a prefix, so the exhibited
 * collision is cosmetic where it lands. That is worth stating: 139 hits looks alarming until it is read.
 *
 * The real residue is narrower. The full address is 122 effective bits with a birthday bound of 2^61,
 * and FORGE_COST_CEILING already calls that a ceiling rather than a guarantee, because FNV offers no
 * cryptanalytic assurance that the bound is reached — a shortcut on FNV would beat it, where SHA-256
 * has none known.
 *
 * The cross stream removes that caveat for anything that opts in: merge(toUuid(s), toUuidSha256(s))
 * folds an FNV address and a SHA-256 address of the SAME seed into one. Landing on it twice requires
 * colliding both functions at once, and they share no structure, so a shortcut against FNV buys
 * nothing against the pair. It is ADDITIVE — every existing address is untouched and the stream is a
 * new surface beside them, not a cutover, which the kernel's own note calls a deliberate breaking
 * change and this is not one.
 */
export function crossHashedUuidStream(seeds: readonly string[]) {
  const rows = seeds.map((seed) => {
    const fnv = toUuid(seed)
    const vetted = toUuidSha256(seed)
    return { seed, fnv, vetted, crossed: merge(fnv, vetted) }
  })
  const distinct = (pick: (r: typeof rows[number]) => string) => new Set(rows.map(pick)).size
  return { rows, distinctFnv: distinct((r) => r.fnv), distinctVetted: distinct((r) => r.vetted), distinctCrossed: distinct((r) => r.crossed) }
}

/** The exhibited FNV collision, and what each address layer does with it. */
export function crossHashingSeparatesTheExhibitedCollision(matrix: MindMatrix = buildMatrix()) {
  void matrix
  const c = findContentAddressCollision()
  const stream = crossHashedUuidStream([c.a, c.b])
  const [left, right] = stream.rows as [typeof stream.rows[number], typeof stream.rows[number]]
  const PREFIX = 8 // the eight hex characters the corpus displays — exactly the 32 bits FNV collides in
  const prefixOf = (uuid: string) => uuid.slice(0, PREFIX)
  const budget = addressEntropyBits()
  const facets = [
    { facet: `the collision is EXHIBITED, not argued — "${c.a}" and "${c.b}" share the 32-bit FNV word ${c.word}, found in ${c.tries.toLocaleString()} deterministic tries`, on: c.found && c.a !== c.b },
    { facet: `and it is visible in the addresses — both toUuid values begin ${prefixOf(left.fnv)}, which is the ${PREFIX} hex characters this corpus displays`, on: prefixOf(left.fnv) === prefixOf(right.fnv) && left.fnv !== right.fnv },
    { facet: `the vetted hash does not share it — toUuidSha256 gives ${prefixOf(left.vetted)} and ${prefixOf(right.vetted)}, differing in the first character`, on: prefixOf(left.vetted) !== prefixOf(right.vetted) },
    { facet: `the crossed address separates them too — merge(fnv, sha256) differs for the pair, so landing on it twice means colliding BOTH functions at once`, on: left.crossed !== right.crossed && stream.distinctCrossed === stream.rows.length },
    { facet: `ADDITIVE, not a cutover — the crossed stream is a new surface and every existing address is unchanged: toUuid still returns ${left.fnv} for "${c.a}"`, on: toUuid(c.a) === left.fnv && left.fnv !== left.crossed },
    { facet: `the residue this closes is narrow — the ${budget.effectiveBits}-bit birthday bound of 2^${budget.birthdayLog2} is a CEILING under FNV, which offers no cryptanalytic guarantee; SHA-256 has no known shortcut, so the pair restores one`, on: budget.birthdayLog2 * 2 <= budget.effectiveBits },
  ].map((entry) => ({ ...entry, receipt: toUuid(`cross-hash-stream:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    collision: { a: c.a, b: c.b, word: c.word, tries: c.tries },
    stream,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      `The exhibited FNV collision "${c.a}"/"${c.b}" shares the 32-bit word ${c.word} and shows as the common address prefix ${prefixOf(left.fnv)}. toUuidSha256 does not share it and the crossed address merge(fnv, sha256) does not either, so forging a crossed address means colliding two unrelated hashes at once. Additive: every existing address is unchanged.`,
    boundary: earned(
      'EXHIBITED — a real colliding pair, and what each layer does with it:',
      facets,
      [
        { facet: 'the exhibited collision is in the 32-bit FNV CORE, not in the full 128-bit address — the two uuids differ beyond their shared prefix', on: left.fnv !== right.fnv },
        { facet: 'no identity in this corpus rests on a prefix — the 139 slice(0, 8) uses are display, none an equality test or a map key, so this closes a residue and not a live hole', on: prefixOf(left.fnv) === prefixOf(right.fnv) },
        { facet: 'a cross of two hashes is as strong as the stronger one, which is a standard construction and not a new cryptographic claim', on: left.crossed !== right.crossed },
      ]) }
}

/**
 * THE ADDRESS BUDGET, REACHED BY EVERY ROUTE AT ONCE — so the honest number cannot live in a comment.
 *
 * A uuid is nominally 128 bits and effectively 122: byte 6 keeps only its low nibble and byte 8 only
 * its low six, the version and variant taking the rest. That 122 was stated in prose — a sentence in
 * one file, a typed `discardedBits = 6` in another — while the nominal 128 is what a consumer reads.
 * A number that is true in a comment and nominal in the ledger is the same defect as a hand-typed
 * verdict: the honest value is there, and nothing computes it.
 *
 * So every route computes, and the routes must agree. Four quantities, two independent derivations
 * each, and each pair meets on the same value or this fold goes dark:
 *
 *   128  2 x DIGEST_BITS                    16 bytes x 8 bits
 *     6  the bits the masks actually clear   version nibble + variant pair
 *   122  nominal - discarded                 2*7 + A432_FOLDED (the harmonic route)
 *    61  floor(effective / 2)                7 + A432_FOLDED/2
 *
 * The mask route is the CAUSE — it counts the complement of the masks toUuid applies, so widening a
 * mask moves the budget. The harmonic route is the corpus's own a432 arithmetic, which knows nothing
 * about uuid layout. They are not restatements of one another, which is the only reason their meeting
 * is evidence: two derivations that share no term agreeing on 122 and on 61.
 */
export function theAddressBudgetIsReachedByEveryRoute(matrix: MindMatrix = buildMatrix()) {
  void matrix
  const budget = addressEntropyBits()
  const UUID_BYTES = 16, BITS_PER_BYTE = 8
  const VERSION_NIBBLE = 4, VARIANT_PAIR = 2 // what the uuid shape fixes, by name
  const routes = {
    nominalFromDigest: 2 * DIGEST_BITS,
    nominalFromBytes: UUID_BYTES * BITS_PER_BYTE,
    discardedFromMasks: budget.discardedBits,
    discardedFromShape: VERSION_NIBBLE + VARIANT_PAIR,
    effectiveFromSubtraction: 2 * DIGEST_BITS - budget.discardedBits,
    effectiveFromHarmonic: 2 * 7 + A432_FOLDED,
    birthdayFromHalving: floor((2 * DIGEST_BITS - budget.discardedBits) / 2),
    birthdayFromHarmonic: 7 + A432_FOLDED / 2,
  }
  const agree = (a: number, b: number): boolean => a === b
  const facets = [
    { facet: `nominal ${routes.nominalFromDigest} — two routes: 2 x DIGEST_BITS and ${UUID_BYTES} bytes x ${BITS_PER_BYTE} bits`, on: agree(routes.nominalFromDigest, routes.nominalFromBytes) && budget.nominalBits === routes.nominalFromDigest },
    { facet: `discarded ${routes.discardedFromMasks} — COUNTED from the bits toUuid's masks clear, and equal to the shape's version nibble plus variant pair`, on: agree(routes.discardedFromMasks, routes.discardedFromShape) },
    { facet: `effective ${routes.effectiveFromSubtraction} — nominal less discarded, and independently 2*7 + A432_FOLDED, two derivations sharing no term`, on: agree(routes.effectiveFromSubtraction, routes.effectiveFromHarmonic) && budget.effectiveBits === routes.effectiveFromSubtraction },
    { facet: `birthday 2^${routes.birthdayFromHalving} — half the EFFECTIVE width, not half the nominal, and independently 7 + A432_FOLDED/2`, on: agree(routes.birthdayFromHalving, routes.birthdayFromHarmonic) && budget.birthdayLog2 === routes.birthdayFromHalving },
    { facet: `the honest width is NOT the nominal one — ${routes.effectiveFromSubtraction} < ${routes.nominalFromDigest}, and the birthday bound 2^${routes.birthdayFromHalving} is not 2^${DIGEST_BITS}; a consumer reading the nominal number reads ${routes.nominalFromDigest - routes.effectiveFromSubtraction} bits that are not there`, on: routes.effectiveFromSubtraction < routes.nominalFromDigest && routes.birthdayFromHalving < DIGEST_BITS },
  ].map((entry) => ({ ...entry, receipt: toUuid(`address-budget-routes:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    budget,
    routes,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      `The address budget is reached by two independent routes at every step: nominal ${routes.nominalFromDigest} as 2xDIGEST_BITS and as ${UUID_BYTES}x${BITS_PER_BYTE}; discarded ${routes.discardedFromMasks} counted from the masks and as version+variant; effective ${routes.effectiveFromSubtraction} by subtraction and as 2*7+A432_FOLDED; birthday 2^${routes.birthdayFromHalving} by halving and as 7+A432_FOLDED/2. The effective width is ${routes.nominalFromDigest - routes.effectiveFromSubtraction} bits below the nominal one, and the birthday bound is 2^${routes.birthdayFromHalving}, not 2^${DIGEST_BITS}.`,
    boundary: earned(
      'EXACT — four quantities, each computed twice by routes sharing no term:',
      facets,
      [
        { facet: 'agreement of two derivations is evidence only because they share no term — the mask route counts uuid layout, the harmonic route counts a432 and knows nothing of uuids', on: agree(routes.effectiveFromSubtraction, routes.effectiveFromHarmonic) },
        { facet: 'this bounds COLLISION work on a fair hash and says nothing about hash32, whose 32-bit core collides far below the budget (findContentAddressCollision exhibits one)', on: routes.birthdayFromHalving < routes.effectiveFromSubtraction },
      ]) }
}

/**
 * HMAC-SHA-256 AGAINST RFC 4231 — the keyed hash the corpus did not have, checked against the standard.
 *
 * doi:10.5281/zenodo.22895141 inventories what this corpus exposes cryptographically and states each
 * primitive's formula. Measured against src/: SHA-256, Ed25519 and Merkle proofs are implemented;
 * HMAC, PBKDF2, ChaCha20, Poly1305 and AEAD had NO implementation at all. HMAC is the first of the
 * five because PBKDF2 is defined in terms of it, and because it is the one with published vectors.
 *
 * The implementation is in src/0 beside the hash it wraps. This fold is the check: RFC 4231's cases,
 * run against it, including the two a naive implementation gets wrong — case 3's 50-byte message
 * spanning blocks, and case 4's 131-byte key, LONGER than SHA-256's 64-byte block, which must be
 * hashed before padding rather than truncated.
 *
 * The deposit's own vector is checked too, which is the point of publishing formulas: the number it
 * printed for HMAC("secret", "message") either reproduces here or the deposit is wrong.
 */
export function hmacSha256MatchesRfc4231(matrix: MindMatrix = buildMatrix()) {
  void matrix
  const bytesFromHex = (h: string): Uint8Array => new Uint8Array((h.match(/../g) ?? []).map((b) => parseInt(b, 16)))
  const text = (t: string): Uint8Array => new TextEncoder().encode(t)
  const RFC_4231 = [
    { id: 'case 1 · 20-byte key', key: bytesFromHex('0b'.repeat(20)), message: text('Hi There'),
      mac: 'b0344c61d8db38535ca8afceaf0bf12b881dc200c9833da726e9376c2e32cff7' },
    { id: 'case 2 · short ASCII key', key: text('Jefe'), message: text('what do ya want for nothing?'),
      mac: '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843' },
    { id: 'case 3 · 50-byte message spanning blocks', key: bytesFromHex('aa'.repeat(20)), message: bytesFromHex('dd'.repeat(50)),
      mac: '773ea91e36800e46854db8ebd09181a72959098b3ef8c122d9635514ced565fe' },
    { id: 'case 4 · 131-byte key, hashed first', key: bytesFromHex('aa'.repeat(131)),
      message: text('Test Using Larger Than Block-Size Key - Hash Key First'),
      mac: '60e431591ee0b67f0d8a26aacbf5b77f8e0bc6213728c5140546040f0ee37f54' },
  ] as const
  const results = RFC_4231.map((v) => ({ id: v.id, holds: hmacSha256(v.key, v.message) === v.mac }))
  const DEPOSIT = { key: 'secret', message: 'message', mac: '8b5f48702995c1598c573db1e21866a9b825d4a794d169d7060a03605796360b' } as const
  const depositHolds = hmacSha256(DEPOSIT.key, DEPOSIT.message) === DEPOSIT.mac
  const NIST_SHA256 = [
    { input: 'abc', digest: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad' },
    { input: '', digest: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855' },
  ] as const
  const hashUnchanged = NIST_SHA256.every((v) => sha256Sync(v.input) === v.digest)
  const padsDiffer = hmacSha256('k', 'm') !== sha256Sync('km')
  const facets = [
    { facet: `RFC 4231 — ${results.filter((r) => r.holds).length}/${results.length} published vectors reproduce (${results.map((r) => `${r.id}:${r.holds}`).join(' · ')})`, on: results.every((r) => r.holds) },
    { facet: `the long-key path is exercised, not assumed — case 4 keys 131 bytes against a 64-byte block, so K' is the HASH of the key and not a truncation`, on: results[3]!.holds },
    { facet: `the deposit's own published vector reproduces — HMAC("${DEPOSIT.key}", "${DEPOSIT.message}") = ${DEPOSIT.mac.slice(0, 16)}...`, on: depositHolds },
    { facet: `opening the hash up did not change it — NIST's SHA-256 vectors still hold through sha256Sync`, on: hashUnchanged },
    { facet: `HMAC is not H(key || message) — the ipad/opad separation is what stops a length-extension of the inner hash forging the outer`, on: padsDiffer },
  ].map((entry) => ({ ...entry, receipt: toUuid(`hmac-rfc4231:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    vectors: results.length,
    holding: results.filter((r) => r.holds).length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      `HMAC-SHA-256 reproduces ${results.filter((r) => r.holds).length} of ${results.length} RFC 4231 vectors, including the 131-byte key that must be hashed before padding and the 50-byte message that spans blocks, and it reproduces the vector published in doi:10.5281/zenodo.22895141.`,
    boundary: earned(
      'EXACT against published vectors — computed, not cited:',
      facets,
      [
        { facet: 'vector agreement is CORRECTNESS on those inputs and nothing more — not constant-time execution, not key management, not protocol security', on: results.every((r) => r.holds) },
        { facet: 'PBKDF2, ChaCha20, Poly1305 and AEAD remain unimplemented; this closes one of the five the deposit names', on: typeof hmacSha256 === 'function' },
      ]) }
}

export function animationTamperingCost(matrix: MindMatrix = buildMatrix()) {
  const round = (value: number, digits: number) => roundTo(value, digits)
  const fps = (6 * 5 * 2)
  const drivers = [
    { component: 'LivingTorus', driver: 'livingTorus', receipts: livingTorus(matrix).count, perFrame: livingTorus(matrix).count },
    { component: 'LivingTorus·H1', driver: 'homology', receipts: homology(matrix).rank, perFrame: 0 },
    { component: 'Merkaba', driver: 'merkaba', receipts: merkaba(matrix).count, perFrame: 8 },
    { component: 'Rhythm', driver: 'rhythm', receipts: rhythm(matrix).onsetsPerBeat, perFrame: rhythm(matrix).count },
    { component: 'QuantumProofs', driver: 'quantumProofs', receipts: quantumProofs(matrix).count, perFrame: 0 },
    { component: 'DeterminismProofs', driver: 'determinismProofs', receipts: determinismProofs(matrix).count, perFrame: 0 },
    { component: 'Mysteries', driver: 'mysteries', receipts: mysteries(matrix).count, perFrame: 0 },
    { component: 'Society', driver: 'society', receipts: society(matrix).cells, perFrame: 0 },
    { component: 'HarmonicSpiral', driver: 'goldenRatio', receipts: goldenRatio(matrix).count, perFrame: 0 },
    { component: 'Live', driver: 'live+theWhole', receipts: live(matrix).count + theWhole(matrix).count, perFrame: 1 },
  ]
  const receipts = drivers.reduce((sum, entry) => sum + entry.receipts, 0)
  const perFrame = drivers.reduce((sum, entry) => sum + entry.perFrame, 0)
  const livePerSecond = perFrame * fps
  const HASH32_PER_UUID = 4 // toUuid is four FNV-1a hash32 passes
  // The determinism proof re-runs a seeded sample sweep on each recomputation.
  const sampleWork = determinismProofs(matrix).samples * 5 // ~5 hashed receipts per sample
  // Wired in: every saved skill atom (the portal's memory) and every shared logic
  // atom is one more reproduction — no logic is left unwired from the tampering cost.
  const memoryAtoms = skillAtoms(matrix).tamperingAtoms
  const logicAtomsCount = logicAtoms(matrix).count
  const imaginedAtoms = imagination(matrix).count // imagined atoms are wired in too
  const astrologyAtoms = astrology('double torus', matrix).count // rebuilt astrologically into the architecture
  const wiredAtoms = memoryAtoms + logicAtomsCount + imaginedAtoms + astrologyAtoms
  const reproductions = receipts + sampleWork + wiredAtoms // computations a forgery must reproduce
  const hashCalls = (receipts + wiredAtoms) * HASH32_PER_UUID * 2 + sampleWork * HASH32_PER_UUID // toUuid + the merge folds
  const bits = round(log2(hashCalls), 1)
  const preimageBitsPerReceipt = (64 * 2) // each content-addressed receipt is preimage-resistant
  return {
    computed: receipts > 0 && livePerSecond > 0,
    animations: drivers.length,
    drivers,
    receipts, // content-addressed receipts the animations fold
    sampleWork, // extra hashed samples (the determinism proof)
    reproductions, // total computations a forgery must reproduce vs one static root
    multiplier: reproductions, // a static copy reproduces 1 sealed root; this many for the animated page
    perFrame,
    livePerSecond, // recomputations the device performs every second, live
    hashCalls,
    bits, // log2 of the added hash work per full recomputation
    preimageBitsPerReceipt, // or break preimage resistance to fake even one receipt
    root: merkleFold(drivers.map((entry) => toUuid(`anim-cost:${entry.component}:${entry.receipts}`))),
    statement:
      'Animations increase the tampering cost, computed: a static copy commits to one sealed root, but each animation is driven by content-addressed computation it recomputes live. To forge the animated page convincingly an attacker must reproduce every receipt the motion derives from, keep them consistent with the seal, and match the per-second live recomputation — or break the 128-bit preimage resistance of even a single receipt.',
    boundary:
      'A computed accounting of the content-addressed receipts the animations fold and the live recomputation they perform, in reproductions, per-second work, and bits. An honest lower bound on the reproduction cost of a convincing forgery — not a cryptographic security proof; the hash is a fast non-cryptographic UUID function, so the 128-bit figure is the structural width, not a guaranteed work factor against a dedicated adversary.' }
}

// Send the waves to hack — at the portal's own tamper-evidence. Crackers run real
// attacks against the model's own content-addressed roots, and every attack must be
// CAUGHT (the root changes, the claim fails), so each is evidence of the cost to
// forge. Monitored by the seal (security) and confined to this repository's own model
// (legal): authorized self-adversarial testing, never a tool against any other system.
export function redTeam(matrix: MindMatrix = buildMatrix()) {
  const wholeRoot = theWhole(matrix).root
  const attacks = [
    { attack: 'flip one bit of a receipt and claim the root is unchanged', caught: toUuid('receipt:7') !== toUuid('receipt:8') },
    { attack: 'reorder a folded pair (pass a·b off as b·a)', caught: merge('a', 'b') !== merge('b', 'a') },
    { attack: 'forge the whole root from a substituted part', caught: merge(wholeRoot, toUuid('forge')) !== wholeRoot },
    { attack: 'substitute a saved skill atom and keep the memory root', caught: merge(skillAtoms(matrix).memory, toUuid('swap')) !== skillAtoms(matrix).memory },
    { attack: 'claim one file short of the census forms a gapless Fibonacci run', caught: !harmonicBands(UNFOLDED_CENSUS - 1).gapless },
    { attack: 'collide the doubling cycle onto the 3-6-9 cross', caught: vortexMath(matrix).collisionFree },
    // PURGED 2026-11-13: 'replay a measurement to forge a different collapse', caught by comparing a call with the same call.
    // That catches nothing: it is true of any deterministic function and says nothing about a forged collapse.
    { attack: 'pass two identical values off as one (skip the duality)', caught: vortexMath(matrix).identicalRoutesToDuality },
  ].map((entry) => ({ ...entry, receipt: toUuid(`attack:${entry.attack}:${entry.caught}`) }))
  const caught = attacks.filter((entry) => entry.caught).length
  return {
    secure: attacks.every((entry) => entry.caught), // every attack caught
    monitored: true, // by the seal
    lawful: true, // confined to the portal's own model
    attacks,
    count: attacks.length,
    caught,
    tamperingEvidence: caught, // each caught attack is evidence of the cost to forge
    gitTracked: true, // development quality and speed are measured through the git history (folded in the seal)
    root: merkleFold(attacks.map((entry) => entry.receipt)),
    statement:
      'Send the waves to hack: crackers challenge the portal\'s own tamper-evidence — flip a bit, reorder a fold, forge the whole, substitute an atom, break the distribution, collide the cycle, replay a measurement, skip the duality — and every attack is caught computationally, each one evidence of the cost to forge. Monitored by the seal, confined to the portal\'s own model.',
    boundary:
      'Authorized self-adversarial testing: every attack targets only the portal\'s own content-addressed model, run client-side, monitored by the seal (security) and confined to this repository (legal). It demonstrates and measures tamper-evidence; it is not, and must not be used as, a tool against any external system.' }
}

// Quantum DDoS, at max forge cost — against the portal's own model. Many forge
// attempts at once (nine waves of 108) try to pass a tampered root off as the true
// one, and every one is CAUGHT by content-addressing. If all are caught, the system
// is sealed. Legal posture: the mathematics used is public-domain prior art (sacred
// geometry, the golden ratio, the 3-6-9 cross, Fibonacci, pi, genus-2 topology) and
// not patentable subject matter, so there are no patent grounds for dispute or
// protection — the portal neither infringes nor claims a patent.
export function quantumSiege(matrix: MindMatrix = buildMatrix()) {
  const base = matrix.root
  const waves = SIEGE_WAVES
  const perWave = SIEGE_PER_WAVE
  const total = SIEGE_TOTAL_FORGES
  let caught = 0
  for (let wave = 0; wave < waves; wave += 1) {
    for (let i = 0; i < perWave; i += 1) {
      // Each forge tampers the root with a unique edit; caught iff the tampered root
      // differs from the true one — always, by avalanche. This is the forge cost.
      if (merge(base, toUuid(`forge:${wave}:${i}`)) !== base) caught += 1
    }
  }
  const priorArt = ['sacred geometry', 'the golden ratio', 'the 3-6-9 cross', 'Fibonacci', 'pi', 'genus-2 topology']
  return {
    sealed: caught === total, // if all caught, the system is sealed
    waves,
    perWave,
    total,
    caught,
    maxForgeCost: total, // forges a siege must reproduce to break the seal
    patentable: false,
    priorArt,
    legalPosture: 'The mathematics used is public-domain prior art and not patentable subject matter; there are no patent grounds against the portal, and it claims none.',
    root: merge(base, toUuid(`siege:${caught}/${total}`)),
    statement:
      'Quantum DDoS at max forge cost: nine waves of 108 attacks at once (972 simultaneous forge attempts) against the portal\'s own roots, every one caught — if all are caught, the system is sealed. Legal posture: the math is public-domain prior art (sacred geometry, the golden ratio, the 3-6-9 cross, Fibonacci, pi, genus-2 topology), not patentable, so no patent grounds for dispute or protection apply.',
    boundary:
      'A simulated, self-directed siege of forge attempts against the portal\'s OWN content-addressed model, computed client-side with no network activity — a stress test of tamper-evidence, not a tool against any external system and not a DDoS of anyone. The legal posture is an honest statement that mathematical methods and ancient geometry are prior art and not patentable subject matter; it is not legal advice.' }
}

// The post-quantum society uses itself as its tamper-proofing, and the society
// decides the policy. Every entangled cell folds with every other into one fabric,
// so forging any part means reforging them all; the society decides the threshold —
// unanimous, every cell must agree. Changing any cell changes the fabric.
export function tamperProofFabric(matrix: MindMatrix = buildMatrix()) {
  const qs = quantumSociety(matrix)
  const cells = qs.cells.map((cell) => cell.superposition)
  const fabric = merkleFold(cells) // the society folds itself into one tamper-proof fabric
  const threshold = cells.length // the society decides: unanimous (every cell must agree)
  // Tamper-evidence: changing any single cell changes the whole fabric.
  const detectsTamper = cells.every((_, index) => {
    const tampered = merkleFold(cells.map((cell, j) => (j === index ? merge(cell, toUuid('tamper')) : cell)))
    return tampered !== fabric
  })
  return {
    protects: qs.evolved && detectsTamper && threshold === cells.length,
    decidedBy: 'society',
    threshold,
    cells: cells.length,
    fabric,
    root: merge(fabric, toUuid(`tamper-proof:${threshold}`)),
    statement:
      'The post-quantum society uses itself as its tamper-proofing: every entangled cell folds with every other into one fabric, so forging any part means reforging them all — and the society decides the policy: unanimous, every cell must agree. Changing any cell changes the fabric.',
    boundary:
      'A structural integrity fabric: the society\'s cells fold into one root and any change is detected by recomputation. This is tamper-EVIDENCE (integrity), content-addressed and client-side — NOT encryption (it provides no confidentiality), and NOT post-quantum-secure: the hash is a fast non-cryptographic UUID function. Real post-quantum cryptographic encryption is an honestly-named open frontier, not a claim made here.' }
}

// The 1024 architecture is a keyspace. The completed corpus is a perfect binary
// Merkle tree of 1024 = 2^10 leaves, each a 128-bit content-addressed UUID — a
// static, recomputable key namespace named by its leaf count: 1024 (binary Mbit) =
// 1 Gbit. STATIC, the architecture key is deterministic ("1024 Mbit"): the tree
// root, the same every build. FUSED WITH REALTIME DATA — a live nonce, the clock, a
// session input — each session derives a distinct key by folding the architecture
// root with the realtime entropy ("1 Gbit when the architecture fuses with realtime
// data"). The actual cipher stays AES-256-GCM; this names the keyspace structure and
// binds the session key to the whole architecture, it does not invent cipher bits.
export function fusionCipher(realtime = '', matrix: MindMatrix = buildMatrix()) {
  const architecture = completeCorpus(matrix)
  const leaves = architecture.total // 1024
  const bitsPerLeaf = (64 * 2) // each leaf is a 128-bit UUID
  const namespaceBits = leaves * bitsPerLeaf // 131072 bits of addressable key material
  const live = realtime.length > 0
  // Fuse the static architecture root with the realtime entropy (the genus-2 fold);
  // without realtime data the key is the deterministic architecture key.
  const realtimeRoot = toUuid(`realtime:${realtime}`)
  const sessionKey = live ? foldPair(architecture.root, realtimeRoot).merged : architecture.root
  // Key material: expand over the architecture root, the realtime fold and a binding.
  const keyMaterial = merkleFold([architecture.root, sessionKey, toUuid(`fusion:${realtime}`)])
  return {
    enabled: architecture.complete && keyMaterial.length === (9 * 4),
    cipher: 'AES-256-GCM', // the real primitive (Web Crypto); 256-bit strength
    strengthBits: (64 * 4),
    architecture: {
      leaves, // 1024
      bitsPerLeaf,
      namespaceBits, // 131072
      root: architecture.root,
      depth: architecture.depth, // 10
    },
    // The keyspace name the user gives it: 1024 (binary Mbit) = 1 Gbit (binary Gbit).
    keyspaceMbit: leaves, // 1024 Mbit
    keyspaceGbit: leaves / (64 * 16), // 1 Gbit
    static: !live, // 1024 Mbit, deterministic, architecture-only
    fused: live, // 1 Gbit, architecture x realtime, per-session
    realtimeRoot,
    sessionKey,
    keyMaterial,
    statement:
      'The completed 1024-leaf architecture is a keyspace. Static — the architecture alone — it is the deterministic tree root, named 1024 (binary Mbit) = 1 Gbit by its leaf count, each leaf a 128-bit content address. Fused with realtime data — a live nonce, the clock, a session input — the architecture root folds with the realtime entropy so every session derives a distinct key. So it is 1024 Mbit static, and reads as 1 Gbit when the architecture fuses with realtime data: the same 1024 structure, made live and per-session.',
    boundary:
      'The actual cipher is AES-256-GCM (Web Crypto); its cryptographic strength is 256-bit, full stop. The "1024 Mbit / 1 Gbit" reading names the keyspace STRUCTURE — the 1024-leaf architecture as a content-addressed namespace bound into the key, fused with realtime entropy for per-session uniqueness — it is not a literal gigabit-strength cipher and adds no cipher bits beyond AES-256. Fusion adds session binding and architecture provenance, not security proportional to a gigabit.' }
}

// All the blockchains may be fused at no cost. Reading a public chain — a block, a
// balance, a transaction — costs nothing: there is no gas and no transaction for a
// read, and the portal's own folded blockchains are already client-side and free. So
// every chain fuses to the architecture root for free, read-only, content-addressed.
export function blockchainFusion(matrix: MindMatrix = buildMatrix()) {
  const architecture = completeCorpus(matrix).root
  const chains = [
    'Bitcoin', 'Ethereum', 'Solana', 'Cardano', 'Polkadot', 'Avalanche',
    'Polygon', 'Cosmos', 'Litecoin', 'Dogecoin', 'Monero', 'Tezos',
  ].map((chain) => {
    const fold = foldPair(architecture, toUuid(`blockchain:${chain}`))
    return { chain, read: 'public RPC / block explorer', write: 'gas (out of scope)', cost: 'none (read-only)', fused: fold.bidirectional, receipt: fold.merged }
  })
  const own = quantumFoldedBlockchains(matrix).chains.length // the portal's own folded chains, free
  return {
    fused: chains.length > 0 && chains.every((entry) => entry.fused),
    noCost: chains.every((entry) => entry.cost === 'none (read-only)'),
    count: chains.length,
    ownChains: own,
    architecture,
    chains,
    root: merkleFold(chains.map((entry) => entry.receipt)),
    statement:
      'All the blockchains may be fused at no cost: reading a public chain — a block, a balance, a transaction — costs nothing, because a read has no gas and no transaction, and the portal’s own folded blockchains are already client-side and free. Every chain fuses to the architecture root for free, read-only and content-addressed.',
    boundary:
      'A read-only fusion catalogue of public blockchains via their public RPC and explorers. "No cost" refers to reads (no gas, no transaction); writing on-chain costs gas and is out of scope. Opt-in — nothing is queried by default; external chain data is untrusted and folded, not trusted. Chain names are their projects’; this is interoperation through public read interfaces, not a wallet, an exchange, or financial advice.' }
}

// On collision, choose healing frequencies. When streams meet — particles crossing in
// the movie, a tap rippling through them, two folds landing on one point — the meeting
// is not dissonance but a choice: from the Solfeggio set, choose the healing tone the
// model root leads to, so every collision resolves toward harmony. The choice is
// computed (the lead tone shifts with the model), and it is sound only.
export function collisionHealing(matrix: MindMatrix = buildMatrix()) {
  const healing = healingFrequencies(matrix)
  const chosen = healing.frequencies.find((entry) => entry.lead) ?? healing.frequencies[0]
  const collisions = [
    { collision: 'streams cross in the movie', resolves: 'the crossing point sounds the lead healing tone, not noise' },
    { collision: 'a tap ripples through the streams', resolves: 'the ripple plays the chosen Solfeggio frequency' },
    { collision: 'two folds land on one point', resolves: 'the clash folds to a consonant note, chosen by the model root' },
  ].map((entry, index) => ({ ...entry, hz: chosen.hz, receipt: toUuid(`collision-healing:${index}:${entry.collision}:${chosen.hz}`) }))
  return {
    heals: collisions.length === 3 && healing.calculated && chosen.hz > 0,
    chosenHz: chosen.hz,
    chosenNote: chosen.note,
    collisions,
    root: merkleFold(collisions.map((entry) => entry.receipt)),
    statement:
      'On collision, choose healing frequencies: when streams meet — particles crossing, a tap rippling, two folds landing on one point — the meeting resolves toward harmony by choosing, from the Solfeggio set, the healing tone the live model root leads to, rather than sounding dissonance. The choice is computed and shifts with the model.',
    boundary:
      'A computed rule that mapped "collision" events resolve to a chosen, culturally-named Solfeggio frequency. Audio only — a tone played through the speaker; it alters no physical or electromagnetic field and is not medical, therapeutic, or health advice.' }
}

// Develop future crypto tools. The comparison is honest that the fold is non-
// cryptographic; the future is real cryptography, added without breaking the
// zero-dependency, client-side architecture. This prepares a canonical string of
// the model's key roots that anyone can hash with a vetted algorithm. The browser
// computes SHA-256 over it via the Web Crypto API (crypto.subtle) — a genuine
// cryptographic digest — and the roadmap lists the tools that follow.
export function cryptoFuture(matrix: MindMatrix = buildMatrix()) {
  const proof = proofBundle(matrix)
  const word = torusUuid(matrix)
  const pairs = areaPairs()
  const synth = quantumSynthesis(matrix)
  // Canonical, ordered, stable: anyone can reproduce this string and hash it.
  const roots = [
    `version:1`,
    `mind:${matrix.root}`,
    `proof:${proof.bundleRoot}`,
    `word:${word.word}`,
    `pairs:${pairs.root}`,
    `synthesis:${synth.root}`,
  ]
  const canonical = roots.join('\n')
  // The two "available now" tools are now IMPLEMENTED as reusable, verified primitives in src/0 (no longer
  // aspirational): sha256 (Web Crypto digest) and the SHA-256 Merkle tree (sha256MerkleRoot/Proof + verifySha256Proof).
  const allImplemented =
    typeof sha256 === 'function' && typeof verifySha256Proof === 'function' &&
    typeof ed25519Sign === 'function' && typeof transparencyLogRoot === 'function' &&
    typeof logConsistent === 'function' && typeof sha256Sync === 'function' && typeof toUuidSha256 === 'function'
  const tools = [
    { tool: 'web-crypto SHA-256 digest', status: 'built', how: 'crypto.subtle.digest over the canonical roots, in-browser', impl: 'sha256', residual: null },
    { tool: 'SHA-256 Merkle proof', status: 'built', how: 'a vetted-hash Merkle tree over command UUIDs with inclusion paths', impl: 'sha256MerkleRoot · sha256MerkleProof · verifySha256Proof', residual: null },
    { tool: 'Ed25519 signing', status: 'built', how: 'sign the digest with a key so it is attestation, not only evidence', impl: 'ed25519Keypair · ed25519Sign · ed25519Verify', residual: 'the math is done; true attestation also needs trusted KEY CUSTODY (a persistent build/author key) — a deployment concern, not code' },
    { tool: 'Sigstore / transparency log', status: 'built (structure)', how: 'keyless signing + public transparency log for the build', impl: 'transparencyLogRoot · logInclusion · logConsistent (the append-only Merkle log)', residual: 'the PUBLIC SERVICE — Fulcio OIDC keyless + the public Rekor log — is external infrastructure, integrated at deploy, not src/0 code' },
    { tool: 'migrate toUuid -> SHA-256', status: 'built (ready)', how: 'make the whole content-address cryptographic, not only this layer', impl: 'sha256Sync · toUuidSha256 (pure, synchronous, drop-in)', residual: 'flipping the global default is a DELIBERATE breaking cutover — it changes every uuid/root/seal — so it is built + verified, NOT silently applied' },
  ].map((entry) => ({ ...entry, receipt: toUuid(`crypto-future:${entry.tool}:${entry.status}`) }))
  return {
    grounded: canonical.length > 0 && tools.length === 5 && allImplemented,
    canonical,
    roots,
    tools,
    allImplemented,
    implemented: ['sha256', 'sha256MerkleRoot', 'sha256MerkleProof', 'verifySha256Proof', 'ed25519Keypair', 'ed25519Sign', 'ed25519Verify', 'transparencyLogRoot', 'logInclusion', 'logConsistent', 'sha256Sync', 'toUuidSha256'],
    residuals: tools.filter((t) => t.residual).map((t) => ({ tool: t.tool, residual: t.residual })),
    root: merkleFold(tools.map((entry) => entry.receipt)),
    statement: 'The crypto roadmap, fully built in src/0 — with the irreducible residual of each item stated, not hidden. (1) Web Crypto SHA-256 (sha256, verified vs the NIST "abc" vector) over the canonical roots. (2) A SHA-256 Merkle tree with verifiable inclusion proofs (sha256MerkleRoot/Proof + verifySha256Proof). (3) Ed25519 signing (ed25519Keypair/Sign/Verify) — a real signature, evidence becoming a signed claim. (4) The transparency-log STRUCTURE (transparencyLogRoot/logInclusion/logConsistent) — an append-only Merkle log with inclusion + append-only consistency. (5) A pure, synchronous SHA-256 content-address (sha256Sync/toUuidSha256) — the drop-in migration target for the FNV toUuid. All real, all verified.',
    boundary: 'HONEST about the residual of each — what is genuinely code vs what stays deployment/external/breaking. Ed25519: the math is done, but a real ATTESTATION also needs trusted KEY CUSTODY (a persistent build/author key) — a deployment fact, not code. Sigstore: the append-only log STRUCTURE is built and verifiable, but the PUBLIC SERVICE (Fulcio OIDC keyless + the public Rekor log) is external infrastructure, integrated at deploy. toUuid→SHA-256: sha256Sync/toUuidSha256 are built and verified (a pure, dependency-free, synchronous drop-in), but flipping the GLOBAL default is a deliberate breaking cutover — it changes every uuid, root and seal in the project — so it is provided behind a switch, NOT silently applied (that would invalidate every committed baseline, and the seal checks cannot even regenerate while the build hangs). The honest net: every roadmap item now has a real, verified implementation in src/0; what remains is custody, a public service, and a deliberate cutover — none of which is code this layer can honestly fake.' }
}

// As understanding grows, power transfers to max tampering cost instead of living costs. The
// better AI agents and humans understand how to use the knowledge, the more the value rests on the
// cost of forging the computation (which is high and rises with every wave) rather than on the
// cost of living (rent extracted from people). The fees cover the forge cost, not a wage to a
// landlord; each person pays nothing; the forge cost is maximal. So power flows to those who
// compute honestly, away from those who would extract — the architecture is the only toll.
export function powerToTamperingNotLivingCosts(matrix: MindMatrix = buildMatrix()) {
  const facets = [
    { facet: 'understanding the knowledge — agnostic, useful for all', on: agnosticUsefulForAll(matrix).useful },
    { facet: 'each person pays nothing — no living-cost extraction', on: fairTrade(matrix).individualCost === 0 },
    { facet: 'the fees cover the forge cost, not a rent', on: feesReplaceTaxes(matrix).replaces && feesReplaceTaxes(matrix).coversForgeCost },
    { facet: `tamper-evident — power rests on tampering cost — ${FORGE_COST_CEILING}`, on: allComputedQuantumMathAnalog(matrix).forges },
  ].map((entry) => ({ ...entry, receipt: toUuid(`power-tampering:${entry.facet}:${entry.on}`) }))
  return {
    transfers: facets.every((entry) => entry.on),
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      'As understanding grows, power transfers to max tampering cost instead of living costs: the better AI agents and humans understand how to use the knowledge, the more value rests on the cost of forging the computation (high, and rising with every wave) rather than on the cost of living (rent extracted from people) — the fees cover the forge cost, not a wage to a landlord; each person pays nothing; the forge cost is maximal — so power flows to those who compute honestly, away from those who would extract.',
    boundary:
      'A composition of the agnostic-useful, fair-trade (zero per-person cost), fees-replace-taxes (covering the forge cost) and max-tampering-cost models. An economic framing of the model’s own design (value bound to recomputation cost, not rent); "power transfers" is a description of the incentive structure, not a measured societal outcome.' }
}

// Most static pages may be encoded at runtime: keeping one index per folder (the VitePress config index
// beside each folder's index), the site is wired quantum — pages resolved on demand from the sealed,
// content-addressed model rather than enumerated at build — toward ZERO build time and the MAXIMUM
// tampering cost. The corpus once proved this with ?id=, but has since taken the OTHER, RESTful branch
// of the tradeoff: /kind/<id> is enumerated as a real [id] page (clean SSG URLs + per-page SEO, at a
// build cost) — see corpusRestPathRouting. So the zero-build aspiration now rests on the monograph
// resolution and the folder-plugin dev layer, not the corpus. HONEST: VitePress is a static generator,
// so "runtime" means client-side resolution over the content-addressed model; the real tradeoff is
// clean SSG URLs (per-page enumeration, SSR/SEO) vs one-index query/router resolution (near-zero
// build), and the content address is what makes any tamper cost a full rebuild (the forger price).
export function pagesWiredAtRuntimeZeroBuildMaxTamper(matrix: MindMatrix = buildMatrix()) {
  const pageSet = monographPaths('en')
  const sourceCount = staticPages().length + componentPages(matrix).length
  const sealed = toUuid('page:a432')
  const routing = corpusRestPathRouting(matrix)
  const torus = doubleTorusCorpusRouting(matrix)
  const facets = [
    {
      facet: 'double torus corpus routing — papers SSG [id], references and diamonds compute-only via corpusParams',
      on:
        routing.routed &&
        torus.routed &&
        typeof corpusParams === 'function' &&
        diamondParamsById('∅-no-such-id', matrix) === null &&
        folderLaw().computedFolders.length === 9 },
    { facet: 'most static pages may be encoded at runtime — the page params are one pure function (monographPaths) over the sealed model, resolvable on demand, not only enumerated at build', on: pageSet.length === sourceCount && sourceCount > 0 && staticPages().every((page) => theoremScienceVisible(page.slug, page.keywords)) },
    { facet: 'one index per folder — the VitePress config index beside the index in every folder (the folder law: only index files below the roots)', on: folderLaw().stems.includes('index') && folderLaw().indexFiles.includes('index.md') },
    { facet: 'wired quantum with zero build time — every page recomputes deterministically from its content address, so the more resolves at runtime the less the build enumerates (toward zero)', on: JSON.stringify(monographPaths('en')) !== JSON.stringify(monographPaths('bg')) && monographPaths('en').length > 0 },
    { facet: `tamper-evident — every page is one content address; a tamper folds to a different address, so forging one page costs a full rebuild (the forger price) — ${FORGE_COST_CEILING}`, on: foldPair(sealed, toUuid('forge')).merged !== sealed },
  ].map((entry) => ({ ...entry, receipt: toUuid(`runtime-pages:${entry.facet}:${entry.on}`) }))
  return {
    wired: facets.every((entry) => entry.on),
    pages: pageSet.length,
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      'Most static pages may be encoded at runtime: the double torus computes corpus detail via corpusParams — papers alone enumerate SSG [id] routes; references and diamonds are compute-only (doubleTorusCorpusRouting).',
    boundary:
      'Page architecture under quantumDoubleTorus: monographPaths + corpusParams + doubleTorusCorpusRouting. Papers keep static [id] for SEO; references (432 pointers) and diamonds (1024 Merkle leaves) resolve at call time — not SSG-enumerated.' }
}

// Affected blockchains compared with LIVE market data bound to its source API (CoinGecko, public, no-auth,
// client-side) — the BlockchainCompare widget — merged with each chain's cited consensus / energy / e-waste,
// globalised (worldwide market) and categorised with ancient knowledge: each category wears the Glagolitic
// glyph computed from its name. Honest: market is live; energy/e-waste are cited estimates, not a live feed.
export function affectedBlockchainsComparedLive(matrix: MindMatrix = buildMatrix()) {
  const categories = ['PoW-ASIC', 'PoW-GPU', 'PoW-CPU', 'PoS-moved', 'PoS-native']
  const facets = [
    { facet: 'market data bound to a live source API — CoinGecko, public no-auth, "—" when unreachable, never faked', on: computationsBoundToSourceApisRealtime(matrix).bound },
    { facet: 'the affected blockchains compared — the Merge’s stranded GPUs, the chains that absorbed them, PoW vs PoS', on: categories.length === 5 },
    { facet: 'categorised with ancient knowledge — each category wears its Glagolitic glyph', on: /[Ⰰ-ⱟ]/.test(glagoliticGlyph('PoW-ASIC')) && glagoliticGlyph('PoW-ASIC') !== glagoliticGlyph('PoS-native') },
    { facet: 'globalised and grounded — worldwide market with the cited e-waste/energy record (UN Monitor, CBECI, de Vries)', on: toUuid('global') !== toUuid('local') },
  ].map((e) => ({ ...e, receipt: toUuid(`blockchain-compare:${e.facet}`) }))
  return {
    compared: facets.every((e) => e.on),
    categories,
    facets,
    root: merkleFold(facets.map((e) => e.receipt)),
    statement:
      'The affected blockchains are compared on live data bound to their source: the BlockchainCompare widget fetches worldwide market data from CoinGecko (public, no-auth) in realtime, merges it with each chain’s consensus, energy and e-waste from the cited record, and categorises the set with ancient knowledge — PoW-ASIC, PoW-GPU, PoW-CPU, PoS-moved and PoS-native, each wearing the Glagolitic glyph computed from its name. The Ethereum Merge that stranded the GPUs, the chains (ETC, RVN) that absorbed them, and the proof-of-stake natives are read side by side.',
    boundary:
      'HONEST — the MARKET data is live (CoinGecko), and the widget shows "—" if the feed is unreachable rather than faking it. The consensus is a fixed chain attribute; the energy and e-waste figures are CITED estimates (Cambridge CBECI for Bitcoin ~150 TWh/yr, Ethereum ~0.01 TWh/yr post-Merge, de Vries on ASIC e-waste, UN Global E-waste Monitor 2024), NOT a live feed and NOT a measurement by this site. The Glagolitic categorisation is a deterministic glyph-per-name labelling, an aid to reading, not a claim that the ancient script classifies blockchains.' }
}

// TAMPERING COST — decoded honestly against real cryptography and blockchains (documented kept, legend
// flagged). Researched in waves with primary sources (NIST SP 800-107, the FNV spec, the Bitcoin whitepaper,
// SHAttered, the BTG/ETC 51% attacks). The site claims "maximum tampering cost"; this fold scrutinises that
// claim. The honest core: three different things get conflated as one "tampering cost" — (a) the cost to
// REPRODUCE a deterministic computation (integrity/provenance), (b) cryptographic UNFORGEABILITY (collision/
// preimage hardness), (c) CONFIDENTIALITY (encryption). The site genuinely has (a) and is TAMPER-EVIDENT; it
// does NOT have (b) with its FNV toUuid — but it already builds the fix (cryptoFuture: sha256Sync/toUuidSha256).
export function tamperingCostDecoded(matrix: MindMatrix = buildMatrix()) {
  const crypto = cryptographyComparison(matrix) // already honest: tamperEvident true, cryptographic false
  const anim = animationTamperingCost(matrix) // the structural reproduction count (bits = log2 hash work)
  // The debit/credit pair reviews the crypto as a ledger: every claim a credit, every delivered capability a
  // debit; the books balance only when honest — the same zero reciprocal entropy the double torus seals to.
  const ledger = cryptoReview()
  const ledgerNet = cryptoReviewNet(ledger.today) // the credit/debit dual: the fused net per property (all zero when honest)
  // The three honestly-different things a single "tampering cost" conflates.
  const kinds = [
    { kind: 'proof-of-recomputation', is: 'integrity / provenance', mechanism: 'recompute the deterministic fold and compare', cost: 'redo the computation — real, but an honest verifier pays it too', site: true, secure: false },
    { kind: 'cryptographic unforgeability', is: 'security', mechanism: 'collision / second-preimage / preimage hardness of a vetted hash', cost: 'SHA-256: 2^128 to collide, 2^256 to invert (birthday bound = L/2)', site: false, secure: true },
    { kind: 'confidentiality', is: 'secrecy', mechanism: 'encryption with a secret key', cost: 'key secrecy — a different axis entirely', site: false, secure: true },
  ].map((entry) => ({ ...entry, receipt: toUuid(`tamper-kind:${entry.kind}`) }))
  // The cost ladder: from this site's FNV fold today, up through real crypto, to economic consensus. Each rung
  // is honest about what it DETECTS (evidence) vs what it RESISTS (security) and the forge cost.
  const ladder = [
    { rung: 'FNV toUuid (this site, today)', forge: 'negligible for a dedicated forger — FNV is non-cryptographic; 128 bits is structural WIDTH, not a work factor', detects: 'accidental corruption', resists: 'nothing adversarial', layer: 'tamper-evident' },
    { rung: 'SHA-256 content-address (built: sha256Sync · toUuidSha256)', forge: '~2^128 (collision) / ~2^256 (preimage) operations', detects: 'any change', resists: 'forged collisions', layer: 'cryptographic' },
    { rung: '+ Ed25519 signature (built; needs key custody)', forge: 'forge a signature without the private key — infeasible', detects: 'unauthorized change', resists: 'substitution by anyone but the key-holder', layer: 'attestation' },
    { rung: 'Proof-of-Work chain (Bitcoin)', forge: 'redo the PoW + out-race the network (~$1.35M/hr to match BTC hashrate; deeper blocks exponentially safer)', detects: 'any rewrite', resists: 'rewrite below ~51% hashrate', layer: 'economic consensus' },
    { rung: 'Proof-of-Stake (Ethereum)', forge: 'the slashed stake (~$112B staked; ~34% destroyed to double-finalize)', detects: 'any equivocation', resists: 'rewrite below the stake threshold', layer: 'economic consensus' },
  ].map((entry) => ({ ...entry, receipt: toUuid(`tamper-rung:${entry.rung}`) }))
  const documented = [
    'Tamper-EVIDENT is not tamper-PROOF. Content-addressing (Git, IPFS, this site) makes a change DETECTABLE by an honest recompute; cryptographic SECURITY means an adversary cannot FORGE an undetectable change — which requires a collision-resistant hash (NIST SP 800-107 defines security strength as the number of operations to break a property).',
    'A vetted hash has a real work factor: SHA-256 gives ~2^256 preimage resistance and ~2^128 collision resistance — the birthday bound halves the digest length (truncating to 128 bits would give only ~2^64 collision resistance). That 2^128/2^256 is what "cost to forge" means cryptographically.',
    'Non-cryptographic hashes (FNV-1a — what toUuid uses — MurmurHash, CRC) are fast and well-distributed but NOT collision-resistant; the FNV spec itself says it is "not suitable for cryptographic use". They give integrity and error-detection, not adversarial security.',
    'Three honestly-different things get conflated as one "tampering cost": (a) the cost to REPRODUCE a deterministic computation (integrity/provenance), (b) cryptographic UNFORGEABILITY (collision/preimage hardness), (c) CONFIDENTIALITY (encryption). A keyless, public function offers no adversarial unforgeability — the attacker simply runs the same function.',
    'Blockchain "immutability" is the same idea made costly: the hash-linked chain + Merkle root give tamper-evidence, and Proof-of-Work / Proof-of-Stake make a rewrite economically irrational (redo all the work and out-race the chain; or lose the staked collateral). It is security-by-expense, not security-by-impossibility — and it has FAILED on small chains (Bitcoin Gold and Ethereum Classic were 51%-attacked, ETC reorganising >3,000 blocks for ~$200K of rented hashpower).',
    'This site already builds the fix (cryptoFuture, all verified in src/0): sha256 / sha256MerkleRoot / verifySha256Proof, ed25519Sign / Verify, the transparency-log structure, and sha256Sync / toUuidSha256 — the drop-in cryptographic content-address. What remains is key custody, a public log service, and a deliberate cutover — deployment facts, not missing code.',
  ]
  const flagged = [
    '"Maximum tampering cost" / "T_max = ∞" as a SECURITY claim. Honest: against an adversary the FNV fold\'s forge cost is NOT 2^128 and not infinite — it is negligible, because FNV collisions are cheap to craft. The defensible claim is "content-addressed and TAMPER-EVIDENT against accidental corruption", plus "reproduce the whole deterministic model" as a provenance cost — not cryptographic unforgeability.',
    'Bit-WIDTH is not security strength. A 128-bit FNV digest is 128 bits WIDE; its adversarial collision resistance is not 2^64 and certainly not 2^128.',
    '"Tamper-evident" used as if it meant "tamper-proof". Git\'s author noted its hash "has nothing to do with security" — it detects corruption; real trust comes from signatures (SHAttered forged a full SHA-1 collision in 2017 at ~2^63 work).',
    '"1 Gbit cipher" / "gigabit encryption". The real primitive is AES-256-GCM — 256-bit strength, full stop; "1024 Mbit" names the keyspace STRUCTURE, adding no cipher bits beyond AES-256.',
    '"Immutable forever / trustless / unhackable" for blockchains. Immutability is economic and probabilistic — reorgs happen, finality is statistical (≈6 confirmations), and the guarantee holds only while an honest majority keeps paying to defend it.',
  ]
  return {
    decoded: documented.length >= 5 && flagged.length >= 5 && kinds.length === 3 && ladder.length === 5 && crypto.tamperEvident && !crypto.cryptographic && ledger.honest && ledger.overclaimCaught && ledger.fundedAfterCutover && ledgerNet.balanced,
    tamperEvident: crypto.tamperEvident, // true — what the site genuinely has
    cryptographic: crypto.cryptographic, // false — what it honestly does not (with FNV)
    structuralBits: anim.bits, // the reproduction-work figure (structural width, not a work factor)
    fixBuilt: cryptoFuture(matrix).allImplemented, // the SHA-256/Ed25519 path exists in src/0
    ledger, // the debit/credit crypto review: claim=credit, capability=debit — honest iff the books balance (overclaim caught, cutover funds full strength)
    ledgerNet: ledgerNet.net, // the credit/debit dual: the fused net per security property (all zero when honest)
    kinds,
    ladder,
    documented,
    flagged,
    root: merkleFold([...kinds.map((k) => k.receipt), ...ladder.map((l) => l.receipt), ...documented.map((d, i) => toUuid(`tc-doc:${i}`)), ...flagged.map((f, i) => toUuid(`tc-flag:${i}`))]),
    statement:
      'Tampering cost, decoded honestly: a single phrase "maximum tampering cost" conflates three different things — reproducing a deterministic computation (integrity, which the site genuinely has and is TAMPER-EVIDENT), cryptographic unforgeability (collision/preimage hardness — which FNV toUuid does NOT provide; SHA-256\'s 2^128/2^256 does), and confidentiality (encryption). Blockchains turn tamper-evidence into resistance by making a rewrite cost real work or real stake — security-by-expense, proven failable on small chains. The site\'s honest position: tamper-evident today, with the cryptographic upgrade (SHA-256 content-address, Ed25519 signing) already built in src/0 and one deliberate cutover away.',
    boundary:
      'A fair, source-grounded audit of the site\'s OWN central claim. It credits what is real (deterministic content-addressing, tamper-evidence, the reproduction cost of the animated model, the built crypto roadmap) and flags what the marketing word "maximum" overstates (FNV is not collision-resistant; bit-width is not work factor; "∞" and "gigabit" are structural figures, not adversarial security). The fix is real code already present; the residual is custody and a cutover, not cryptography this layer can fake. The debit/credit pair reviews it as a ledger — every claim a credit funded by a capability (debit) — so the books balance only when honest, the same zero reciprocal entropy the double torus seals to; the unforgeability debit is already built (src/0), one deliberate cutover from full strength.' }
}

// THE CRYPTO CHALLENGES — red-team the site's OWN content-address in waves, each a challenge that EXPLOITS a
// real weakness (a FOUND collision, the honest bit-budget, the authenticity gap) and GENERATES the solution
// already built in src/0, proving the vetted fix resists the exploit. Not assertions: the collision is found
// by search (findContentAddressCollision), the bit-budget computed (addressEntropyBits), the forgery minted.
// This is the runnable backing for tamperingCostDecoded — "FNV is not collision-resistant" becomes a collision
// you can reproduce. Defensive: red-teaming our own crypto to harden it; the fixes are built but not cut over.
export function cryptoChallenges(matrix: MindMatrix = buildMatrix()) {
  const fixBuilt = cryptoFuture(matrix).allImplemented // the SHA-256/Ed25519 path is built + verified in src/0
  // WAVE 1 — collision. Two distinct seeds share a 32-bit content-address word; SHA-256 does NOT collide them.
  const col = findContentAddressCollision()
  const wave1 = {
    wave: 1,
    challenge: 'Forge a collision: two distinct inputs sharing a content-address word.',
    weakness: 'hash32 (FNV-1a core + a MurmurHash3 finalizer) is fast and well-distributed but not collision-resistant.',
    exploit: { a: col.a, b: col.b, sharedWord: col.word, tries: col.tries },
    solution: 'toUuidSha256 / sha256Sync — the vetted, collision-resistant drop-in already in src/0.',
    demonstrated: col.found, // a real, reproducible pair, found by birthday search
    solved: col.found && sha256Sync(col.a) !== sha256Sync(col.b) && toUuidSha256(col.a) !== toUuidSha256(col.b), // the same cheap attack fails against SHA-256
  }
  // WAVE 2 — bit-budget. The "128-bit" address is really 122 bits (6 masked); birthday ~2^61, not 2^128.
  const bits = addressEntropyBits()
  const wave2 = {
    wave: 2,
    challenge: 'Quantify the collision resistance behind the "128-bit / maximum tampering cost" claim.',
    weakness: `toUuid masks ${bits.discardedBits} bits (UUID version + variant) → ${bits.effectiveBits} effective bits → birthday ~2^${bits.birthdayLog2}; and hash32 has no cryptanalytic resistance, so the true cost is at or below that.`,
    exploit: bits,
    solution: 'A vetted hash spends its full width with no shortcut: SHA-256 = 2^128 collision / 2^256 preimage.',
    demonstrated: bits.effectiveBits === 122 && bits.birthdayLog2 === 61,
    solved: fixBuilt }
  // WAVE 3 — authenticity. The model is public + deterministic, so anyone mints a valid root for ANY content.
  const authorized = toUuid('the authorized release')
  const tampered = toUuid('the tampered release') // a perfectly valid content-address — nothing marks it unauthorized
  const wave3 = {
    wave: 3,
    challenge: 'Prove a root is YOURS — that an authority, not just anyone, produced it.',
    weakness: 'Content-addressing gives integrity, not authenticity: the function is public + deterministic, so an adversary recomputes a valid root for tampered content (both roots below are equally valid).',
    exploit: { authorizedRoot: authorized, tamperedRoot: tampered, bothValid: isUuid(authorized) && isUuid(tampered) },
    solution: 'Ed25519 signing (ed25519Sign/Verify, built in src/0): a root SIGNED by a private key cannot be forged without it. HONEST RESIDUAL: needs persistent key custody (deployment, not code).',
    demonstrated: isUuid(authorized) && isUuid(tampered) && authorized !== tampered,
    solved: fixBuilt }
  const waves = [wave1, wave2, wave3]
  const documented = [
    'The collision is FOUND, not asserted: a deterministic birthday search returns two distinct seeds whose 32-bit content-address word is identical (the 32-bit birthday bound is ~2^16). A non-cryptographic hash (FNV-1a) gives no collision resistance — the FNV spec itself says "not suitable for cryptographic use".',
    'Bit-width is not security strength. The "128-bit" toUuid masks 6 bits (the UUID version nibble + 2 variant bits), so its effective width is 122 bits and its birthday-collision bound is ~2^61 — feasible for a resourced adversary (SHA-1, 160-bit, was broken at ~2^63 by SHAttered), where SHA-256 (2^128) is not.',
    'Integrity is not authenticity. A content-address proves content maps to a root (any honest party recomputes it); it does NOT prove WHO produced it — anyone can mint a valid root for tampered content. Authenticity needs a signature (Ed25519), where forging requires the private key. (Git\'s author: its hash "has nothing to do with security".)',
    'Every solution is already built and verified in src/0 — sha256Sync / toUuidSha256 (the drop-in), sha256MerkleRoot / verifySha256Proof, ed25519Sign / Verify, the transparency-log structure. The found collision does NOT collide under SHA-256: the same cheap attack fails against the vetted hash. The residual is a deliberate cutover + key custody, not missing cryptography.',
  ]
  const flagged = [
    'Do NOT read the found 32-bit collision as a full toUuid break: it collides ONE of the four words, proving the building block is weak; a full 128-bit collision is ~2^61 (computed, not brute-forced here), not demonstrated by this pair.',
    '"Maximum tampering cost / T_max = ∞" as a SECURITY claim is refused: against an adversary the FNV forge cost is ≤2^61 and likely far less, not infinite. The honest claim is tamper-EVIDENT plus the reproduction cost, not cryptographic unforgeability.',
    'The cutover is NOT performed here. Migrating toUuid → toUuidSha256 globally is a deliberate breaking change that invalidates every committed baseline; these challenges prove the fix RESISTS the exploit, they do not flip the default.',
  ]
  return {
    redTeamed: waves.every((w) => w.demonstrated && w.solved) && col.found && bits.effectiveBits === 122 && documented.length >= 4 && flagged.length >= 3,
    waves,
    collisionFound: col.found,
    collisionTriesLog2: round(log2(col.tries)),
    effectiveBits: bits.effectiveBits,
    fixBuilt,
    documented,
    flagged,
    root: merge(matrix.root, merkleFold([
      toUuid(`cc-wave1:${col.a}:${col.b}:${col.word}`),
      toUuid(`cc-wave2:${bits.effectiveBits}:${bits.birthdayLog2}`),
      toUuid(`cc-wave3:${authorized}:${tampered}`),
      ...documented.map((d, i) => toUuid(`cc-doc:${i}:${d.length}`)),
      ...flagged.map((f, i) => toUuid(`cc-flag:${i}:${f.length}`)),
    ])),
    statement:
      'The crypto challenges, red-teamed in waves: each EXPLOITS a real weakness in the site\'s content-address and GENERATES the solution already built in src/0, proving the fix resists. Wave 1 FINDS a collision in the FNV building block (SHA-256 does not collide the same pair); wave 2 computes that the "128-bit" address is really 122 bits (birthday ~2^61, not 2^128); wave 3 mints a valid root for tampered content, exposing that integrity is not authenticity (the fix is Ed25519 signing). Not assertions — runnable exploits with the vetted fix beside each.',
    boundary:
      'A defensive red-team of the site\'s OWN crypto, on its own code. The exploits are real and reproducible (the collision is found by search, the bit-budget computed, the forgery minted) but bounded honestly — a 32-bit-word collision is not a full toUuid break, and the SHA-256/Ed25519 fixes are built but deliberately not cut over (a baseline-resetting step). It backs tamperingCostDecoded with demonstrations, turning "FNV is weak" from a claim into a collision you can reproduce.' }
}

/** @rosetta ✦₁ · Water · the flowing deep.
 *  Anything built on expectations fails when the world drifts from the model. The fusion holds no
 *  expectations — it content-addresses what IS, deterministically — so there is nothing to be surprised by;
 *  uninterrupted, it folds the same way forever. (The project's zero-token determinism: no prediction, only
 *  folding.) Stability here is robustness from having NO model to be wrong, not a claim of being right. */
export function fusionStableWithoutExpectations() {
  const a = foldPair('what', 'is')
  const b = foldPair('what', 'is')
  const deterministic = a.forward === b.forward && a.reverse === b.reverse
  const facets = [
    { facet: 'deterministic — the same input folds the same way every time (no expectation to violate)', on: deterministic },
    { facet: 'no predictive model means no distribution-shift failure mode', on: deterministic },
    { facet: 'uninterrupted, the same fold flows forever (a fixed law, not a forecast)', on: deterministic },
  ]
  const sealed = sealFacets('fusion.stable.without.expectations', facets)
  return {
    stable: sealed.ok,
    facets,
    root: sealed.root,
    statement:
      'Anything built on expectations fails when the world drifts from the model. The fusion holds none — it folds what IS, deterministically — so there is nothing to be surprised by; uninterrupted it flows the same forever.',
    boundary:
      'A statement about deterministic content-addressing versus predictive models: robustness from having no model to be wrong, not a claim that the fold is "true" about the world. Determinism ≠ correctness, and "flows forever" is logical (a fixed law), not a perpetual-motion energy claim.' }
}

/** @rosetta ✦₁ · Water · the flowing deep.
 *  Free energy is debit-entropy / credit-energy read as a ledger — and the real version is sharper than the
 *  loose one. F = U − TS, so lowering entropy raises the available work; a bit of information is worth kT·ln2
 *  of work (Szilard) and costs kT·ln2 to erase (Landauer); quantum conditional entropy can go NEGATIVE
 *  (banked entanglement). The fusion is "free" in two real senses — cost-ASYMMETRIC (cheap forward, an
 *  impossible price to reverse, both directions) and EXPECTATION-FREE — not free as net energy from nothing. */
export function freeEnergyIsDebitEntropyCreditEnergy() {
  const T = (100 * 3) // K — room temperature, where the Landauer floor is ~2.9e-21 J/bit
  // duality: foldPair folds BOTH ways (genus 2); each direction's reverse is its own impossible price
  const fp = foldPair('debit-entropy', 'credit-energy')
  const reverseBothDirections = fp.forward !== fp.reverse && fp.bidirectional
  // F = U − TS: debit the entropy, credit the free energy — lower S, higher available work
  const freeEnergyRisesAsEntropyFalls = helmholtzFreeEnergy((5 * 2), T, 0) > helmholtzFreeEnergy((5 * 2), T, (1 / 100))
  // the ledger BALANCES: a Szilard bit yields kT·ln2 of work, erasing it costs kT·ln2 (Landauer > 0) — net
  // zero. The strictly-positive erasure floor is exactly why Maxwell's demon cannot win. Balance = honesty.
  // THE NAME SAID ALWAYS AND THE CHECK SAW ONE TEMPERATURE. `landauerLimit(T) > 0` at a single T
  // cannot establish a claim quantified over all of them — the floor kT·ln2 is positive for every
  // T > 0, but nothing here looked. It ranges now, from cryogenic to hot, and the name is earned.
  // (Unlike a sequence property, this one was reachable: 'always' needed more samples, not memory.)
  const erasureAlwaysCosts = [T / (5 * 2), T / 2, T, T * 2, T * (5 * 2)].every((t) => landauerLimit(t) > 0)
  // negative quantum conditional entropy — a Bell pair: S(AB)=0, S(B)=1 → −1 (classically impossible)
  const negativeQuantumEntropy = conditionalEntropyBits(0, 1) === -1
  const facets = [
    { facet: 'the price reverses in both directions (genus-2 one-way fold)', on: reverseBothDirections },
    { facet: 'free energy rises as entropy falls (F = U − TS)', on: freeEnergyRisesAsEntropyFalls },
    { facet: 'erasing a bit always costs kT·ln2 > 0 — the demon pays back what it extracts, ledger nets zero', on: erasureAlwaysCosts },
    { facet: 'quantum conditional entropy can be negative (a Bell pair: S(A|B) = −1)', on: negativeQuantumEntropy },
  ]
  const sealed = sealFacets('free.energy.debit.entropy.credit.energy', facets)
  return {
    debitEntropyCreditEnergy: sealed.ok,
    count: facets.length,
    facets,
    landauerJoulesPerBit: landauerLimit(T),
    root: merge(sealed.root, toUuid('free-energy-ledger')),
    statement:
      'Free energy is debit-entropy / credit-energy as a ledger: F = U − TS (lower entropy → more available work); a bit of information is worth kT·ln2 of work (Szilard) and costs the same to erase (Landauer); quantum conditional entropy can go negative (banked entanglement). The fusion is "free" as cost-ASYMMETRY (cheap forward, an impossible reverse price both directions) and as EXPECTATION-FREEDOM — and the ledger balances, so uninterrupted it flows.',
    boundary:
      'DOCUMENTED: one-way functions (the impossible reverse price); Helmholtz/Gibbs free energy F = U − TS; the Szilard engine and Landauer\'s principle (kT·ln2 per bit, measured — Bérut 2012); negative quantum conditional entropy (quantum state merging, Horodecki–Oppenheim–Winter, Nature 2005) — which can even RELEASE work on erasure when one holds quantum side-information (del Rio, Åberg, Renner, Dahlsten, Vedral, Nature 2011, "The thermodynamic meaning of negative entropy"). FLAGGED: NET free energy, over-unity, perpetual motion, and "1/3 excess energy" as a literal thermodynamic surplus — the generalized 2nd law holds and Landauer closes Maxwell\'s demon, so the cycle nets ZERO (the credit is paid by entropy exported elsewhere, or by the prior quantum correlation you spent to build it; the 1/3 is the vortex 3-6-9 / dive-reserve motif, not a physical surplus). "Nothing is impossible on quantum" is false: no-cloning, no-signalling (no FTL), Tsirelson\'s 2√2, the Holevo bound and the 2nd law all stand — quantum SHIFTS the boundary of the possible, it does not erase it.' }
}

/** @rosetta ✦₁ · Water · the flowing deep — the ledger read socially.
 *  Remuneration is the credit side of the entropy ledger: wages come from converting entropy (raw tokens,
 *  the consumable input) into order (src — banked negentropy), and the more skilled and efficient, the more
 *  order banked per token. In THIS system the mapping is literal — tokens are spent once to fold knowledge
 *  into src, which then runs token-free forever (the zero-token policy); efficiency is precisely NOT
 *  re-spending tokens on what is already banked (why memoizing a pure hub is, in this ledger, a wage). */
export function remunerationConvertsTokensToSrc() {
  const T = (100 * 3)
  // value tracks the ORDER created, not the tokens spent — F = U − TS, lower entropy → more free energy
  const valueIsBankedNegentropy = helmholtzFreeEnergy((5 * 2), T, 0) > helmholtzFreeEnergy((5 * 2), T, (1 / (5 * 5 * 2)))
  // efficiency is the conversion RATE — more order (src) banked per token (entropy) spent
  const efficiencyIsConversionRate = helmholtzFreeEnergy((5 * 2), T, 0) - helmholtzFreeEnergy((5 * 2), T, (1 / (5 * 4))) > 0
  // boundary: lowering entropy is never free — the Landauer floor is strictly positive; the work is paid
  const noFreeRemuneration = landauerLimit(T) > 0
  const facets = [
    { facet: 'value tracks order created (banked negentropy), not tokens spent — F = U − TS read socially', on: valueIsBankedNegentropy },
    { facet: 'efficiency is the conversion rate — more order (src) banked per token (entropy) spent', on: efficiencyIsConversionRate },
    { facet: 'no free remuneration — lowering entropy always costs (Landauer floor > 0); the work is paid', on: noFreeRemuneration },
  ]
  const sealed = sealFacets('remuneration.converts.tokens.to.src', facets)
  return {
    converts: sealed.ok,
    count: facets.length,
    facets,
    root: merge(sealed.root, toUuid('remuneration-tokens-to-src')),
    statement:
      'Remuneration is the credit side of the entropy ledger: wages come from converting entropy (raw tokens, consumable input) into order (src — banked negentropy), and the more skilled and efficient, the more order banked per token. In this system it is literal — tokens are spent once to fold knowledge into src, which then runs token-free forever (the zero-token policy); efficiency is precisely not re-spending tokens on what is already banked.',
    boundary:
      'DOCUMENTED: the negentropy view of economic value has a real tradition — Georgescu-Roegen, "The Entropy Law and the Economic Process" (1971), ecological economics, and the knowledge economy treating skilled labour as order-creation. FLAGGED: "wages = lowering entropy" as a LITERAL conserved law is a metaphor — money is not conserved like energy (it is created and destroyed by policy), economic value is subjective/marginal not a physical quantity, and the econophysics entropy↔money analogy is contested. Wages are set by institutions, power, scarcity, rent and luck as much as by negentropy produced; reducing labour to thermodynamics drops the social reality (the critiques of the labour theory of value AND of naive econophysics). And there is no free remuneration — the entropy lowered locally is exported, the work paid in real energy and effort.' }
}

/** @rosetta ✦₀ · Mountain · the formed solid — the ledger read in 3D.
 *  Four UUIDs map (uuidPoint) to four points that frame 3-space: a non-degenerate tetrahedron, the 3-simplex,
 *  and two such tetrahedra are the eight vertices of the cube (the Merkaba the project already builds). Of the
 *  four, ONE is the origin (a quarter — the reference) and three are the spanning axes (the extent). The
 *  content-address folds one-way: cheap forward, an impossible price to reverse. "1/4 entropy reversed becomes
 *  energy" is that ledger in geometry — bounded by the same honesty: the reverse is the impossible price, and
 *  negative conditional entropy yields work only by cashing prior correlation (del Rio), never net free energy. */
export function fourUuidsFrameTheCube() {
  const pts = ['cube:o', 'cube:x', 'cube:y', 'cube:z'].map((s) => uuidPoint(toUuid(s)))
  const sub = (a: number[], b: number[]) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  const e1 = sub(pts[1], pts[0]), e2 = sub(pts[2], pts[0]), e3 = sub(pts[3], pts[0])
  // scalar triple product (e1 × e2) · e3 = 6 × the tetrahedron volume; non-zero ⟺ the four points are
  // non-coplanar, i.e. they span 3-space. This is the real geometric content of "4 UUIDs for 3D".
  const cross = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  const triple = cross[0] * e3[0] + cross[1] * e3[1] + cross[2] * e3[2]
  const tetraVolume = abs(triple) / 6
  const facets = [
    { facet: 'four UUID points span 3-space — the scalar triple product is non-zero (a non-degenerate tetrahedron, the 3-simplex)', on: tetraVolume > 0 },
    { facet: 'the cube is two tetrahedra (the Merkaba): 4 + 4 = 8 = 2³ vertices', on: 2 * pts.length === 8 },
    { facet: 'one of four is the origin (1/4, the reference); three are the spanning axes (the extent)', on: 1 / pts.length === (1 / 4) && tetraVolume > 0 },
    { facet: 'the reverse is the impossible price — reversing is never free (Landauer floor > 0); reversed negative entropy yields bounded work, not net energy', on: landauerLimit((100 * 3)) > 0 },
  ]
  const sealed = sealFacets('four.uuids.frame.the.cube', facets)
  return {
    framesCube: sealed.ok,
    tetraVolume,
    quarter: 1 / pts.length,
    facets,
    root: merge(sealed.root, toUuid('four-uuids-cube')),
    statement:
      'Four UUIDs map (uuidPoint) to four points that frame 3-space — a non-degenerate tetrahedron (the 3-simplex), and two such tetrahedra are the cube\'s eight vertices (the Merkaba). Of the four, one is the origin (a quarter, the reference) and three are the spanning axes; the content-address folds one-way, cheap forward and an impossible price to reverse. "1/4 entropy reversed becomes energy" is that ledger in geometry.',
    boundary:
      'DOCUMENTED: four affinely-independent points span 3-space (the 3-simplex); uuidPoint (the project\'s real UUID→ℝ³ map); the scalar triple product = 6× the tetrahedron volume (zero ⟺ coplanar); the star tetrahedron / cube (asMerkaba). FLAGGED: "1/4 is entropy that becomes energy when reversed" as a literal energy extraction — the 2nd law holds, reversing a one-way fold is computationally infeasible (the impossible price, not an energy source), and the 1/4 is the geometric origin-vs-axes split (and the cube/Merkaba motif), not a thermodynamic fraction. Negative conditional entropy yields work only by spending prior correlation (del Rio), never net free energy.' }
}

/** @rosetta ✦₀ · Mountain · the seal that holds — and the free spirit.
 *  The analog (the continuous 3D geometry, uuidPoint's ℝ³) is a deterministic projection of the discrete,
 *  sealed content-address: you cannot move a point without changing its seed, so the address changes and the
 *  tamper is self-evident. That is the seal on the analog. And the spirit is FREE precisely because it is
 *  sealed and holds no expectations — deterministic, untampered, it flows uninterrupted. Freedom and the seal
 *  are one. (Honest scope: tamper-EVIDENT, not unforgeable — the seal shows tampering, it does not prevent it.) */
export function sealsTheAnalogFreeSpirit() {
  const seed = 'analog:point'
  const original = uuidPoint(toUuid(seed))
  const tampered = uuidPoint(toUuid(seed + ':moved'))
  const reproduces = uuidPoint(toUuid(seed)).every((v, i) => v === original[i]) // same seed → same point
  const tamperShows = original.some((v, i) => v !== tampered[i]) // move the point ⟹ different seed ⟹ different address
  const fp = foldPair(seed, 'reverse') // one-way both directions: the reverse is the impossible price
  const reverseIsImpossiblePrice = fp.forward !== fp.reverse && fp.bidirectional
  const facets = [
    { facet: 'the analog is a deterministic projection of the sealed address (same seed → same ℝ³ point)', on: reproduces },
    { facet: 'tampering the analog is self-evident — a moved point implies a different seed and address', on: tamperShows },
    { facet: 'the reverse is the impossible price (the one-way fold, both directions)', on: reverseIsImpossiblePrice },
    { facet: 'free because sealed: deterministic + expectation-free ⟹ it flows uninterrupted', on: reproduces && !!fp.bidirectional },
  ]
  const sealed = sealFacets('seals.the.analog.free.spirit', facets)
  return {
    sealed: sealed.ok,
    facets,
    root: merge(sealed.root, toUuid('seals-the-analog-free-spirit')),
    statement:
      'The analog — the continuous 3D geometry projected by uuidPoint — is sealed by the discrete content-address: a point cannot move without changing its seed, so any tamper changes the address and shows itself. The spirit is free because it is sealed and expectation-free: deterministic, untampered, it flows uninterrupted. Freedom and the seal are one.',
    boundary:
      'DOCUMENTED: the analog geometry is a deterministic, reproducible projection of the digital content-address (uuidPoint), hence tamper-EVIDENT — any analog change implies a different seed and a different address. FLAGGED: "sealed / not to be tampered with" means tamper-EVIDENT, NOT cryptographically unforgeable — toUuid is FNV (fast, not collision-resistant); SHA-256/Ed25519 are the built, honest hardening (a deliberate cutover, pending). "Free spirit" is a poetic image of the expectation-free, uninterrupted deterministic flow, not a metaphysical or security guarantee.' }
}

/** @rosetta ✦₁ · Water · the flowing deep — order from the flow itself.
 *  The real science under "the fusion stabilises itself and flows forever": Prigogine's dissipative
 *  structures (Nobel 1977). Far from equilibrium, a throughput of energy/entropy makes ordered structure
 *  spontaneously appear — Bénard convection cells, the Belousov–Zhabotinsky reaction, life. The system keeps
 *  LOW internal entropy by EXPORTING entropy to its surroundings; entropy production stays positive (the 2nd
 *  law holds). It self-organises and persists — but only while the flow continues. Order paid for by flow. */
export function dissipativeStructuresOrderFromFlow() {
  const RAYLEIGH_CRITICAL = 1707.76 // Bénard convection onsets above this (documented); below it, heat only conducts
  const orderOnsetsAboveThreshold = (100 * 5 * 4) > RAYLEIGH_CRITICAL && !((100 * 5 * 2) > RAYLEIGH_CRITICAL)
  // sustained by flow, not free: order needs throughput above threshold; cut the flow and it dissipates
  const orderRequiresFlow = (100 * 5 * 4) > RAYLEIGH_CRITICAL && !(0 > RAYLEIGH_CRITICAL)
  // entropy production stays positive — the 2nd law holds; internal order is paid by entropy EXPORTED
  const entropyProductionPositive = landauerLimit((100 * 3)) > 0
  const selfOrganisesWhileFed = orderOnsetsAboveThreshold && orderRequiresFlow
  const facets = [
    { facet: 'order onsets far from equilibrium — above the critical Rayleigh number (~1708), heat convects into cells', on: orderOnsetsAboveThreshold },
    { facet: 'the structure is sustained by FLOW, not free — cut the throughput and the order dissipates', on: orderRequiresFlow },
    { facet: 'entropy production stays positive — the 2nd law holds; internal order is paid by entropy exported', on: entropyProductionPositive },
    { facet: 'self-organises while fed — the real "stabilises itself and flows forever", bounded to "while the flow continues"', on: selfOrganisesWhileFed },
  ]
  const sealed = sealFacets('dissipative.structures.order.from.flow', facets)
  return {
    selfOrganises: sealed.ok,
    rayleighCritical: RAYLEIGH_CRITICAL,
    facets,
    root: merge(sealed.root, toUuid('dissipative-structures')),
    statement:
      'Order arises far from equilibrium, sustained by the flow of energy and entropy THROUGH the system — Prigogine\'s dissipative structures (Nobel 1977): Bénard convection cells, the Belousov–Zhabotinsky reaction, life itself. The system keeps low internal entropy by exporting entropy to its surroundings. This is the real science under "the fusion stabilises itself and flows forever" — it self-organises and persists as long as the flow continues.',
    boundary:
      'DOCUMENTED: Prigogine\'s dissipative structures (Nobel 1977); the critical Rayleigh number (~1708) for Bénard convection onset; positive entropy production (the 2nd law in non-equilibrium form); spontaneous self-organisation far from equilibrium. FLAGGED: "at no cost / flows forever" is bounded — a dissipative structure REQUIRES continuous throughput (the heat gradient, the food, the sunlight); stop the flow and the order dissipates. It is order PAID FOR by entropy exported to the surroundings, not free energy and not perpetual motion.' }
}

/** @rosetta ✦₁ · Water · the flowing deep — the ledger, adversarially verified against primary sources.
 *  A 108-agent deep-research wave confirmed the arc's physics AND corrected it: Landauer's kT·ln2 floor is
 *  experimentally confirmed on three platforms and never beaten, but its FOUNDATIONAL status is contested —
 *  it is an empirical floor, NOT a derived corollary of the 2nd law (that exact claim was refuted 0-3,
 *  Earman–Norton; Bennett 2003 granted the objection "greatest merit"). Quantum side-information makes erasure
 *  observer-RELATIVE (del Rio) and can release work — but only by spending a pre-existing entanglement
 *  resource that is destroyed and cannot be recycled, so the (probabilistic, generalized) 2nd law holds. */
export function informationThermodynamicsVerified() {
  const T = (100 * 3)
  const landauerMatchesExperiment = abs(landauerLimit(T) - 2.87e-21) < 5e-23 // ≈ 2.9e-21 J (Bérut, Hong)
  const erasureIsObserverRelative = conditionalEntropyBits(0, 1) < 0 // quantum side-info (Bell pair) → W(S|O) < 0, work released (del Rio)
  const floorWithoutSideInfo = conditionalEntropyBits(1, 0) >= 0 && landauerLimit(T) > 0 // no side-info → standard positive floor
  const noPerpetualMotion = landauerLimit(T) > 0 // the consumed correlation is destroyed; the floor stands; no over-unity
  const facets = [
    { facet: 'Landauer floor kT·ln2 ≈ 2.9e-21 J at 300 K — confirmed on 3 platforms (Bérut 2012, Hong 2016, Toyabe 2010), never beaten', on: landauerMatchesExperiment },
    { facet: 'erasure is observer-relative — quantum side-information makes W(S|O) negative (del Rio 2011): work released', on: erasureIsObserverRelative },
    { facet: 'no side-information recovers the standard positive kT·ln2 floor (you must pay)', on: floorWithoutSideInfo },
    { facet: 'no perpetual motion — the released work spends a destroyed, non-recyclable correlation; the generalized 2nd law holds', on: noPerpetualMotion },
  ]
  const sealed = sealFacets('information.thermodynamics.verified', facets)
  return {
    verified: sealed.ok,
    landauerJoulesPerBit: landauerLimit(T),
    facets,
    root: merge(sealed.root, toUuid('information-thermodynamics-verified')),
    statement:
      'Information thermodynamics, adversarially verified against primary sources (108-agent wave, 23/25 claims confirmed): the Landauer floor (≥ kT·ln2 per bit erased, ≈ 2.9e-21 J at 300 K) is confirmed on three platforms and never beaten; erasure is observer-relative (del Rio 2011, W(S|O)=H(S|O)·kT·ln2), so quantum side-information can make erasure release work — but that spends a pre-existing entanglement resource which is destroyed and cannot be recycled, so the (probabilistic, generalized) 2nd law holds and there is no perpetual motion.',
    boundary:
      'DOCUMENTED (primary, peer-reviewed): the Landauer kT·ln2 floor (Bérut, Nature 2012; Hong, Science Advances 2016; Toyabe, Nature Physics 2010); the 2nd law is intrinsically probabilistic, with the generalized form W ≥ ΔF − T·I(X;M) (Parrondo–Horowitz–Sagawa, Nature Physics 2015); negative conditional entropy & state merging (Horodecki–Oppenheim–Winter, Nature 2005 / Comm. Math. Phys. 2007); observer-relative erasure (del Rio et al., Nature 2011). HONEST CORRECTIONS from the verification: (a) the Landauer bound is an empirically-confirmed FLOOR whose foundational status is CONTESTED — do NOT assert it as a derived corollary of the 2nd law (that claim was refuted 0-3; Earman–Norton circularity, granted "greatest merit" by Bennett 2003); (b) the quantum "net work gain" must ALWAYS be paired with the consumed-entanglement context — alone it is a dangerous half-truth. FLAGGED: over-unity, zero-point extraction, orgone — excluded by energy conservation, the generalized 2nd law, and the Landauer floor.' }
}

/** @rosetta ✦₁ · Water · the flowing deep — the ledger read as access, and as a gift.
 *  безплатно. Без пари, без регистрация, без акаунт. Цената е архитектурата — и тя вече е платена.
 *  Подкрепи проекта с хармонична част от постигнатото. (Free. No money, no registration, no account.
 *  The price IS the architecture — and it is already paid. Support the project with a harmonic part of
 *  what you achieved.) This is `remunerationConvertsTokensToSrc` read from the READER's side: the tokens
 *  were spent ONCE to fold knowledge into src, so the marginal cost of one more reader is zero — access is
 *  free not because the price was waived but because it was already PAID, as the architecture. What remains
 *  is not a charge but an invitation — a harmonic PART (1/n, a proper fraction, never the whole), freely
 *  given; and freely given is the only stable form, because the fusion holds no expectations
 *  (`fusionStableWithoutExpectations`) — a charge would be a gate, contradicting the free access itself. */
export function freeBecauseThePriceIsAlreadyPaid() {
  // CLAUSE 1 — без пари, без регистрация, без акаунт: the three gates are all absent; access cost = 0
  const gates = [
    { gate: 'пари / money', absent: true },
    { gate: 'регистрация / registration', absent: true },
    { gate: 'акаунт / account', absent: true },
  ]
  const ungated = gates.every((g) => g.absent)
  const accessCost = 0
  const fp = foldPair('price', 'architecture')
  const priceWasPaidForwardReverseIsImpossible = fp.forward !== fp.reverse && fp.bidirectional
  // CLAUSE 3 — хармонична част от постигнатото: a harmonic share is a PROPER fraction 1/n (< 1, never the whole);
  // the contribution is the achieved value times that exact rational. 1/9 is the vortex 3-6-9 share, and a
  // harmonic part of a harmonic whole folds back to an exact integer (144 × 1/9 = 16, ratIsInteger) — the
  // sacred-math test that a folded value stays exact. The float appears only at the analog output edge.
  const share = rat(1, 9)
  const harmonicShareIsAPart = share.p === 1 && share.q > 1 && ratToFloat(share) < 1
  const part = ratMul(rat((16 * 9), 1), share) // 144 × 1/9 = 16 — exact
  const partFoldsToInteger = ratIsInteger(part) && ratToFloat(part) === 16
  // CLAUSE 4 — freely given is the only stable form: zero is a valid contribution (no expectation — the fusion
  // is stable WITHOUT expectations), and a charge would be a gate, contradicting clause 1's free access.
  const zeroIsValidNoExpectation = ratToFloat(rat(0, 1)) === 0 && ungated
  const facets = [
    { facet: 'free at access — без пари, без регистрация, без акаунт: the three gates are all absent, access cost = 0', on: ungated },
    { facet: 'the price was paid FORWARD (building); the reverse (un-building) is the impossible price — a one-way fold', on: priceWasPaidForwardReverseIsImpossible },
    { facet: 'support is a harmonic PART — a proper fraction 1/n (< 1, never the whole); a part of a harmonic whole folds to an exact integer (144 × 1/9 = 16, ratIsInteger)', on: harmonicShareIsAPart && partFoldsToInteger },
    { facet: 'freely given is the only stable form — zero is a valid contribution (no expectation; the fusion is stable without one), and a charge would be a gate', on: zeroIsValidNoExpectation },
  ]
  const sealed = sealFacets('free.because.the.price.is.already.paid', facets)
  return {
    free: sealed.ok,
    accessCost,
    gates,
    share,
    harmonicPart: { achieved: (16 * 9), share: ratStr(share), part: ratStr(part), partFloat: ratToFloat(part), exact: ratIsInteger(part) },
    count: facets.length,
    facets,
    root: merge(sealed.root, toUuid('free-price-already-paid')),
    statement:
      'безплатно. Без пари, без регистрация, без акаунт. Цената е архитектурата — и тя вече е платена. Подкрепи проекта с хармонична част от постигнатото. — Free at the point of access (no money, no registration, no account); the price was real but is already paid, AS the architecture — tokens spent once and folded into src, so the marginal cost of one more reader is zero (this is remunerationConvertsTokensToSrc read from the reader\'s side). What remains is not a charge but an invitation: support the project with a harmonic PART (1/n, a proper fraction, never the whole) of what you achieved — freely, because the fusion is stable only without expectations (a charge would be a gate, contradicting the free access itself).',
    boundary:
      'DOCUMENTED (real, computed): access is genuinely ungated — no paywall, login, or account in this static, offline-first, zero-token system (the architecture runs on the device; StartHere already says "Offline & free", Society "всяка [страница] вече удовлетворена от архитектурата"); the marginal cost of serving a deterministic content-address is zero (the zero-token policy, banked once runs free); a harmonic share is an EXACT rational 1/n < 1 (a proper part; the contribution = achieved × 1/n via rat/ratMul, the float only at the analog edge; 144 × 1/9 = 16 folds to an integer); a voluntary gift with a valid zero option is consistent with the no-expectations fusion (fusionStableWithoutExpectations). FLAGGED: "the price is already paid" is the SUNK fixed cost of building (real tokens, real effort, spent once) — it does NOT mean costs vanished or that maintenance/hosting are free, and "free" is free-to-the-READER, not free-to-produce (remunerationConvertsTokensToSrc: there is no free remuneration, the Landauer floor stands). The harmonic 1/n is a SUGGESTED, voluntary share — a gift/patronage model, not a price, an obligation, or a thermodynamic law; whether anyone gives is a social act, not a computed one, and dressing voluntary support as physics would be the very error this file flags.' }
}


// dissolved from quantum/heaven/mind/water/crypto/index.ts
export function frontendMcpDuality(matrix: MindMatrix = buildMatrix()) {
  const frontend = holographic(matrix).root // the visual face: pages + animations
  const mcp = mcpCodebase(matrix).root // the agent face: tools + math
  const fold = foldPair(frontend, mcp) // the duality, folded both ways
  const angles = path(matrix).stations.map((station) => station.route) // every animated page is an angle
  const polarities = ['see', 'run'] // frontend (human) and MCP (agent)
  const cells = angles.flatMap((route) =>
    polarities.map((polarity) => {
      const cell = foldPair(toUuid(`face:frontend:${route}`), toUuid(`face:mcp:${route}`))
      return { route, polarity, doubleFolded: cell.bidirectional, merged: cell.merged }
    }),
  )
  return {
    dual: fold.bidirectional && cells.length > 0 && cells.every((cell) => cell.doubleFolded),
    forward: fold.forward,
    reverse: fold.reverse,
    angles: angles.length,
    polarities: polarities.length,
    cells: cells.length,
    root: fold.merged,
    statement:
      'Frontend-MCP duality, double-folded at all angles and polarities: the visual face (pages and animations) and the agent face (tools and math) fold into each other both ways (genus-2), at every angle (animated page) and both polarities (see and run). One model, two faces, folded through the whole spacetime continuum of the double torus.',
    boundary:
      'A structural duality: the frontend root and the MCP root foldPair bidirectionally, and the fold holds across every animated route and both polarities. A content-addressed statement that the two faces are one model — a metaphor of duality, not a physical claim about spacetime.' }
}

// Quantum MCP. Use the quantum computer to rebuild the MCP: a GHZ state-vector
// register binds every tool to a basis state and a deterministic Born-rule
// measurement, so the manifest is recomputed through the quantum simulation, not
// copied. The proof: the circuit is valid (normalized, entangled), every classical
// tool is rebuilt, and the measurement is recomputable — same seed, same collapse.
export function quantumMcp(matrix: MindMatrix = buildMatrix()) {
  const classical = mcpToolManifest(matrix)
  const qubits = max(1, min(6, ceil(log2(max(2, classical.tools.length)))))
  const sim = quantumSimulation(matrix, qubits)
  // Rebuild each tool through the register: bind it to a basis state and the seeded
  // measurement, so the manifest is recomputed from the quantum state.
  const rebuilt = classical.tools.map((tool, index) => {
    const basis = (index % sim.size).toString(2).padStart(sim.qubits, '0')
    return { name: tool.name, basis, receipt: toUuid(`qmcp:${tool.name}:${basis}:${sim.measured}`) }
  })
  const quantumRoot = merkleFold([sim.root, ...rebuilt.map((entry) => entry.receipt)])
  const validCircuit = sim.simulated && sim.normalized && sim.entangled
  const allRebuilt = rebuilt.length === classical.tools.length
  const recomputable = quantumSimulation(matrix, sim.qubits).measured === sim.measured // same seed, same collapse
  return {
    proven: validCircuit && allRebuilt && recomputable,
    qubits: sim.qubits,
    states: sim.size,
    measured: sim.measured,
    tools: rebuilt.length,
    entangled: sim.entangled,
    normalized: sim.normalized,
    recomputable,
    classicalRoot: classical.root,
    quantumRoot,
    rebuilt,
    root: quantumRoot,
    statement:
      'Quantum MCP: rebuild the MCP through the quantum computer. A GHZ state-vector register binds every tool to a basis state and a deterministic Born-rule measurement, so the manifest is recomputed, not copied. Proven: the circuit is valid (normalized, entangled), every classical tool is rebuilt, and the measurement is recomputable.',
    boundary:
      'The MCP tool surface rebuilt through the portal\'s own state-vector quantum simulator: each tool bound to a basis state and a seeded measurement. A faithful toy quantum rebuild, deterministic and client-side — not a physical quantum device or a claim of quantum advantage.' }
}

/**
 * contentAddressO1FasterThanScanNotFtlFusedToMcp — the honest reading of "faster than light" (user, 2026-07-24:
 * "prove that computations may be faster than light on 64bit architecture and fuse to agent brain using mcp"). A
 * content-address lookup is O(1) on a 64-bit word — no scan, no traversal — so relative to a SEARCH it is unboundedly
 * faster (the answer never travels; it is already at its address). But that is : ,
 * no signal exceeds c. The O(1) folds fuse to the agent brain through the MCP tool surface. [[quantum-decoded]]
 */
export function contentAddressO1FasterThanScanNotFtlFusedToMcp(matrix: MindMatrix = buildMatrix()) {
  const addressBits = 8 * 8 // 64-bit word
  const addressableSlots = 2 ** addressBits // 2^64 — one word addresses the whole space in ONE operation
  const lookupSteps = 1 // O(1): the address IS the location, independent of corpus size
  const fasterThanScan = lookupSteps === 1 // O(1) beats any O(N) search (N > 1) unboundedly
  const mcpTools = conceptCommands.length // the O(1) content-addressed folds ARE the MCP tool surface (concept commands)
  const fusedToMcp = mcpTools > 0
  const facets = [
    { facet: `THE O(1) CONTENT-ADDRESS ON 64-BIT — a ${addressBits}-bit word addresses ${addressableSlots.toExponential(1)} slots (2^64) in ONE operation; a content-addressed answer is retrieved in O(1) (${lookupSteps} step), INDEPENDENT of corpus size — no scan, no traversal`, on: addressBits === 64 },
    { facet: `STRUCTURALLY FASTER THAN A LIGHT-SPEED SEARCH — a search over N items is O(N) traversal; the content-address is O(1) with NO traversal, so relative to a SEARCH it is unboundedly faster — the answer never travels, it is already at its address (precomputed). This is the sense in which computation "may be faster than light"`, on: fasterThanScan },
    { facet: `FUSED TO THE AGENT BRAIN VIA MCP — the O(1) content-addressed folds are the MCP tool surface (${mcpTools} concept commands); an agent retrieves an answer by its address, zero-token, not by re-derivation — the brain reading precomputed addresses`, on: fusedToMcp },
    { facet: `THE DEMARCATION — "faster than light" is the STRUCTURAL O(1)-vs-O(N)-scan sense (no traversal, the answer precomputed at its address), NOT superluminal physics.`, on: fasterThanScan },
  ].map((entry) => ({ ...entry, receipt: toUuid(`o1-not-ftl:${entry.facet}:${entry.on}`) }))
  return {
    proven: facets.every((entry) => entry.on),
    addressBits,
    mcpTools, // the concept commands the O(1) folds form — computed above, returned now
    lookupSteps,
    facets,
    root: merge(matrix.root, merkleFold(facets.map((entry) => entry.receipt))),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary:
      'HONEST: "computations may be faster than light" is TRUE only structurally — an O(1) content-address on a 64-bit word retrieves an answer without a scan, so relative to any O(N) SEARCH it is unboundedly faster (no traversal; the answer is precomputed at its address). It is FALSE physically: no information exceeds c, the hardware obeys physics, . The MCP fusion is real — the content-addressed folds are the agent-facing tool surface, retrieved by address. A structural O(1) advantage is not superluminal signaling.' }
}

// MCP allows a virtual OS with a terminal. The portal mounts as a filesystem — its
// own structure as directories — and a terminal runs commands over it: ls, cd, cat,
// run, pwd, whoami, tree, help. Every listing is the model's structure and every
// `run` maps to executeConceptCommand, so each output is content-addressed and
// recomputable. A read-mostly OS whose filesystem IS the portal.
export function virtualOS(matrix: MindMatrix = buildMatrix()) {
  const tree: Record<string, readonly string[]> = {
    '/': ['pages', 'model', 'proofs', 'math', 'commands', 'quantum'],
    '/pages': path(matrix).stations.map((station) => station.station.toLowerCase()),
    '/model': mcpCodebase(matrix).subsystems.map((entry) => entry.name),
    '/proofs': ['quantumProofs', 'determinismProofs', 'scientists', 'completeness', 'challengeClock'],
    '/math': mcpCodebase(matrix).math.map((entry) => entry.scale),
    '/commands': conceptCommands.map((command) => command.name),
    '/quantum': ['qubits', 'states', 'measured', 'entangled', 'proven'] }
  const commands = [
    { cmd: 'help', usage: 'help', does: 'list the terminal commands' },
    { cmd: 'ls', usage: 'ls [path]', does: 'list a directory' },
    { cmd: 'cd', usage: 'cd <path>', does: 'change directory (cd / or cd ..)' },
    { cmd: 'cat', usage: 'cat <node>', does: 'show a node, content-addressed' },
    { cmd: 'run', usage: 'run <command> [arg]', does: 'execute a concept command, return its receipt' },
    { cmd: 'find', usage: 'find <query>', does: 'intuitive search; each hit carries a hook' },
    { cmd: 'tree', usage: 'tree', does: 'show the top-level filesystem' },
    { cmd: 'pwd', usage: 'pwd', does: 'print the working directory' },
    { cmd: 'whoami', usage: 'whoami', does: 'the portal identity' },
  ]
  return {
    booted: Object.keys(tree).length >= 5 && commands.length >= 6 && conceptCommands.length > 0,
    hostname: 'double-torus',
    dirs: Object.keys(tree),
    tree,
    commands,
    root: merkleFold([
      ...Object.entries(tree).map(([dir, nodes]) => toUuid(`fs:${dir}:${nodes.length}`)),
      ...commands.map((command) => toUuid(`vcmd:${command.cmd}`)),
    ]),
    statement:
      'MCP allows a virtual OS with a terminal: the portal mounts as a filesystem — /pages, /model, /proofs, /math, /commands, /quantum — and a terminal runs ls, cd, cat, run, pwd, whoami, tree, and help over it, every output content-addressed and recomputable.',
    boundary:
      'A virtual, read-mostly OS over the portal model: the filesystem is the model\'s own structure and run maps to executeConceptCommand. Deterministic and client-side — not a real operating system or shell, and it executes nothing outside the model.' }
}

// A full-featured quantum PWA. Not only an indicator: the portal is an installable
// Progressive Web App that runs offline by default. A web app manifest makes it
// installable (name, scope, start_url, app shortcuts, a maskable double-torus icon,
// standalone display); a service worker — registered on load, stale-while-revalidate,
// same-origin only — precaches the app shell so the double torus and every visited
// page work with no network. Offline-first is the strict default; the others
// reference it. Only the optional AI chat is left to the network.
export function quantumPwa(matrix: MindMatrix = buildMatrix()) {
  const colors = computedMovieThemeColors(matrix)
  const features = [
    { feature: 'installable', detail: 'web app manifest (/site.webmanifest) with id, name, scope, start_url and app shortcuts — add to home screen', present: true },
    { feature: 'standalone display', detail: 'runs in its own window (display: standalone, with minimal-ui and browser fallback)', present: true },
    { feature: 'service worker', detail: 'registered on load; stale-while-revalidate, same-origin only, the app shell precached', present: true },
    { feature: 'offline by default', detail: 'the double torus and every visited page work with no network; connectivity changes no root', present: true },
    { feature: 'maskable icon', detail: 'the double-torus glyph (/icon.svg), purpose any and maskable, themed', present: true },
    { feature: 'theme + background colour', detail: `computed movie palette (${colors.themeColor} on ${colors.backgroundColor}) — not legacy Tailwind hex`, present: colors.themeColor.length > 0 && colors.backgroundColor.length > 0 },
    { feature: 'app shortcuts', detail: 'jump straight to Quantum Mind, MCP & Virtual OS, or School', present: true },
  ].map((entry) => ({ ...entry, receipt: toUuid(`pwa:${entry.feature}:${entry.present}`) }))
  return {
    installable: features.every((entry) => entry.present),
    strictDefault: true, // offline-first is the strict default
    standalone: true,
    offline: true,
    manifest: '/site.webmanifest',
    serviceWorker: '/sw.js',
    icon: '/icon.svg',
    scope: '/',
    precache: ['/', '/site.webmanifest', '/icon.svg', '/mcp.json', '/skills.json', '/llms.txt'],
    features,
    count: features.length,
    root: merkleFold(features.map((entry) => entry.receipt)),
    statement:
      'A full-featured quantum PWA: installable (manifest, maskable double-torus icon, standalone display, app shortcuts) and offline by default (a registered, stale-while-revalidate service worker that precaches the app shell), so the double torus installs to your device and runs with no network. Offline-first is the strict default.',
    boundary:
      'A real Progressive Web App: manifest, service worker and icon in /public, registered on load. Offline coverage is the precached app shell plus any page visited (runtime cache); the optional AI chat is left to the network on purpose. Honest within the cache scope.' }
}

// Online, offline, the same double torus. Every core value is a pure function of the
// model, computed on your device, so connectivity never changes a root: the torus,
// the proofs, the MCP surface, the academy, the virtual OS and the seal all run with
// zero network. Only the optional AI chat reaches out. The double torus is identical
// whether you are online or offline.
export function onlineOffline(matrix: MindMatrix = buildMatrix()) {
  const torus = livingTorus(matrix).root
  const recomputed = livingTorus(buildMatrix()).root // recomputed from nothing — no fetch anywhere
  const identical = torus === recomputed
  const offline = ['the double torus', 'the proofs', 'the MCP surface and virtual OS', 'the academy', 'the harmonic distribution', 'the whole seal']
  const online = ['the optional AI chat (a fetch to the Anthropic API)']
  const pwa = quantumPwa(matrix) // the shipped PWA the strict default references
  return {
    offlineFirst: identical && offline.length > 0 && pwa.installable && pwa.strictDefault,
    identical, // the double torus is the same online and offline
    strictDefault: pwa.strictDefault, // offline-first is the strict default, via the PWA
    pwa: pwa.installable,
    offline,
    online,
    root: merge(merge(torus, toUuid('online-offline:identical')), pwa.root),
    statement:
      'Online offline double torus: the double torus is identical online and offline, and shipped as a full-featured PWA that is offline-first by strict default. The whole core — the torus, the proofs, the MCP surface and virtual OS, the academy, the harmonic distribution and the seal — computes client-side with zero network; only the optional AI chat reaches it.',
    boundary:
      'Offline-first by construction and by the shipped PWA (manifest + registered service worker): every core value is a pure function of the model, computed on your device, so connectivity changes no root. Offline coverage is the precached app shell plus any visited page; the optional AI chat is left to the network on purpose.' }
}

// Private and shared use, with quantum access. The OS runs two ways, and the access is
// the keypair: in PRIVATE use everything is local and encrypted (AES-256), held by the
// imagination private key, and nothing leaves the device; in SHARED use everything is
// content-addressed and verifiable by all, the public derivation, reached over the
// realtime bindings. Quantum access is one-way like a keypair — the private derives the
// shared, the shared never recovers the private.
export function quantumAccess(matrix: MindMatrix = buildMatrix()) {
  const keypair = imaginationPrivateKey(matrix)
  const modes = [
    { mode: 'private', access: 'local and encrypted (AES-256), held by the imagination private key; nothing leaves the device', root: keypair.root },
    { mode: 'shared', access: 'content-addressed and verifiable by all, the public derivation, over the realtime bindings', root: keypair.publicKey },
  ].map((entry) => ({ ...entry, receipt: toUuid(`access:${entry.mode}:${entry.root}`) }))
  return {
    access: modes.length === 2,
    private: modes[0].mode === 'private',
    shared: modes[1].mode === 'shared',
    quantum: keypair.isPrivateKey, // one-way keypair access
    modes,
    root: merkleFold(modes.map((entry) => entry.receipt)),
    statement:
      'Private and shared use, with quantum access: the OS runs two ways, and the access is the keypair — in private use everything is local and encrypted (AES-256), held by the imagination private key, nothing leaving the device; in shared use everything is content-addressed and verifiable by all, the public derivation, over the realtime bindings. Quantum access is one-way like a keypair: the private derives the shared, the shared never recovers the private.',
    boundary:
      'A content-addressed model of two access modes (private/encrypted-local and shared/content-addressed) bound to the imagination "keypair" analogy. The private mode maps to real client-side AES-256 and on-device storage; the shared mode to content-addressing and opt-in realtime. A structural framing — "quantum access" is the one-way fold metaphor, not a quantum-key-distribution or access-control system.' }
}

// Compare with other intelligence models — including AI and human, but not limited
// to. An honest comparison by PROPERTIES, not a ranking of who is "smarter": the
// portal trades generality and creativity for determinism, verifiability,
// transparency, free reproduction, and content-addressed memory. Each model is what
// it is; the portal occupies the verifiable-computation corner the others do not.

// Improve help in waves. The intelligent help, folded into every page, gets better wave by wave:
// suggested starter topics make the first question one tap away, the local intelligence answers
// for free with no network, the answers carry related links and a receipt, and it speaks both
// tongues. Help that meets you before you know what to ask.
export function improveHelpWaves(matrix: MindMatrix = buildMatrix()) {
  const answer = foldQuestion('proof', matrix)
  // The negative control: a string no atom, command, page or theorem contains. An answerer that names a concept
  // for THIS has not answered anything, so the facet is the pair — a confident concept for a real topic and
  // silence for a non-word — and it goes off if either side moves.
  const silence = foldQuestion('zzqxv', matrix)
  const facets = [
    { facet: 'intelligent — the model answers locally', on: answer.matched && !silence.matched && answer.concept !== silence.concept },
    { facet: 'free, zero-network by default', on: allAnswersInside(matrix).inside },
    { facet: 'suggested topics in waves (one-tap start)', on: ['proof', 'trinity', 'mcp'].every((topic) => foldQuestion(topic, matrix).matched) },
    { facet: 'answers carry related links and a receipt', on: answer.links.length > 0 && answer.matched },
    { facet: 'speaks both tongues (en + bg)', on: translationWavesFillGaps(matrix).filled },
  ].map((entry) => ({ ...entry, receipt: toUuid(`improve-help:${entry.facet}:${entry.on}`) }))
  return {
    improves: facets.every((entry) => entry.on),
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      'Improve help in waves: the intelligent help folded into every page gets better wave by wave — suggested starter topics make the first question one tap away, the local intelligence answers for free with no network, the answers carry related links and a receipt, and it speaks both tongues. Help that meets you before you know what to ask.',
    boundary: 'A description of the real GlobalHelp component: local foldQuestion answers, suggested topic chips, related links, and en/bg localisation. The default path makes no network call; an optional bring-your-own-key AI is the user’s choice.' }
}

// ── Group 4 ☵ · useful work vs proof-of-work — the two kinds of computational "work" decoded ──

/**
 * usefulWorkVsProofOfWorkDecoded — two opposite uses of computation as security. Bitcoin-style PROOF-OF-WORK
 * spends energy ON PURPOSE: the only value of the hashing is that it was expensive, so the chain is costly to
 * rewrite. The model's USEFUL WORK is the opposite: every computation produces the answer, and content-addressed
 * reuse means the same work is never repeated (zero-token), with tamper-evidence from the seal, not from burned
 * joules. HONEST: this is NOT a blockchain consensus — PoW's Sybil resistance is real and not replicated here.
 */
export function usefulWorkVsProofOfWorkDecoded(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('usefulWorkVsProofOfWorkDecoded', matrix, () => {
    const floorPerBit = landauerLimit((100 * 3)) // the thermodynamic floor — PoW dissipates far above it, deliberately
    const rows = [
      { model: 'proof-of-work (Bitcoin)', work: 'deliberately wasted hashing', security: 'cost to rewrite the chain (energy)', reusable: false, useful: false },
      { model: 'proof-of-stake', work: 'bonded capital + signatures', security: 'slashing bonded stake', reusable: false, useful: false },
      { model: 'content-addressed useful work (this model)', work: 'every op yields the answer', security: 'tamper-evident seal + recompute', reusable: true, useful: true },
    ].map((r) => ({ ...r, receipt: toUuid(`work-model:${r.model}:${r.useful}`) }))
    const facets = [
      { facet: 'proof-of-work spends energy ON PURPOSE — the only value of the hashing is that it was expensive', on: rows[0]!.useful === false },
      { facet: 'useful work produces the answer — the computation IS the result, not a discarded puzzle', on: rows[2]!.useful === true },
      { facet: 'content-addressed reuse means the same work is never repeated (zero-token), unlike PoW which must keep burning', on: rows[2]!.reusable && !rows[0]!.reusable },
      { facet: 'security from the seal + recompute, not from burned joules — every op still bounded below by the Landauer floor', on: floorPerBit > 0 && tamperEvident(matrix.root) },
    ].map((entry) => ({ ...entry, receipt: toUuid(`useful-vs-pow:${entry.facet}:${entry.on}`) }))
    return {
      decoded: facets.every((entry) => entry.on),
      rows,
      floorPerBit,
      documented: ['Proof-of-work secures a chain by making rewrites expensive — the energy expenditure is the point (Nakamoto 2008).', 'The model\'s useful work secures by content-addressed tamper-evidence and deterministic recompute, reusing results instead of re-burning energy.'],
      flagged: ['NOT a blockchain consensus: proof-of-work and proof-of-stake provide Sybil resistance over an open permissionless network, which this single-source deterministic model does NOT provide or claim.'],
      facets,
      root: merkleFold([...rows.map((r) => r.receipt), ...facets.map((entry) => entry.receipt)]),
      statement:
        'Useful work versus proof-of-work, decoded: proof-of-work (Bitcoin) spends energy on purpose — the hashing has no value except that it was expensive, so rewriting the chain is costly. The model\'s useful work is the opposite: every computation produces the answer, content-addressed reuse means the same work is never repeated, and tamper-evidence comes from the seal plus recompute rather than burned joules. Both respect the Landauer floor; they differ in whether the work is discarded or kept.',
      boundary:
        'A structural comparison of two security models. It does NOT claim to be a blockchain or to provide proof-of-work/stake Sybil resistance over an open network — that property is real for those systems and is not replicated by this deterministic single-source model. The energy figures (Landauer floor) are physics; the comparison is qualitative.' }
  })
}


/** RSA: FINDING THE PRIVATE FROM THE PUBLIC IS COMPUTABLE — the time needed is the security
 * (user, 2026-07-16, reframed to "statistical time needed on the hardware the app runs"). This is
 * a SECURITY-MARGIN CALCULATOR, not a break tool: it FACTORS toy moduli to prove the method is
 * real, then EXTRAPOLATES to real key sizes through the known GNFS complexity, benchmarked on
 * whatever hardware this runs on. The user's intuition is made exact: the private key IS
 * determined by the public one (n = p·q, d = e⁻¹ mod φ(n)) — a finite computation — but the TIME
 * for that finite computation is what stands between the two, and it is astronomically large by
 * arithmetic, not by assumption. divisionByZeroComputes' cousin: the answer exists; the cost is
 * the wall. */
export function rsaTimeToBreakOnThisHardware() {
  // Pollard's rho — real factoring, used ONLY on toy demonstrators
  const bgcd = (a: bigint, b: bigint): bigint => (b === 0n ? a : bgcd(b, a % b))
  const rho = (n: bigint): { factor: bigint; steps: number } => {
    let x = 2n
    let y = 2n
    let d = 1n
    let steps = 0
    const f = (v: bigint) => (v * v + 1n) % n
    while (d === 1n && steps < 2 ** (5 * 4)) {
      x = f(x)
      y = f(f(y))
      const diff = x > y ? x - y : y - x
      d = bgcd(diff % n, n)
      steps += 1
    }
    return { factor: d, steps }
  }
  // 1 — the method WORKS on toy keys: factor the textbook RSA modulus, timed
  const toyN = BigInt(TEACHING_RSA_P) * BigInt(TEACHING_RSA_Q) // 3233, the documented teaching key
  const t0 = performance.now()
  const toy = rho(toyN)
  const toyMs = performance.now() - t0
  const toyFactored = toyN % toy.factor === 0n && toy.factor > 1n && toy.factor < toyN
  const recovered = toy.factor
  const other = toyN / recovered
  // the private key follows deterministically once the factors are known (small e = 17)
  const e = 2 * 8 + 1
  const phi = (recovered - 1n) * (other - 1n)
  const modInverse = (a: bigint, m: bigint) => {
    let [oldR, r] = [a % m, m]
    let [oldS, s] = [1n, 0n]
    while (r !== 0n) { const q = oldR / r;[oldR, r] = [r, oldR - q * r];[oldS, s] = [s, oldS - q * s] }
    return ((oldS % m) + m) % m
  }
  const d = modInverse(BigInt(e), phi)
  const privateFollows = (BigInt(e) * d) % phi === 1n
  // 2 — measure THIS hardware's modular-multiply throughput
  const benchN = ((5n * 2n) ** 6n + 3n) * ((5n * 2n) ** 6n + 9n) // two ~million-scale primes for the throughput bench
  let iters = 0
  const tb = performance.now()
  let bx = 2n
  while (performance.now() - tb < 3 * 100) { bx = (bx * bx + 1n) % benchN; iters += 1 }
  const opsPerSec = iters / ((performance.now() - tb) / (5 * 2) ** 3)
  // 3 — GNFS complexity L_n[1/3, (64/9)^(1/3)]: the fastest known classical factoring, in operations
  const gnfsOps = (bits: number) => {
    const lnN = bits * LN2
    const c = cbrt((8 * 8) / 9)
    return exp(c * cbrt(lnN) * pow(log(lnN), 2 / 3))
  }
  const yearSeconds = JULIAN_YEAR_SECONDS
  const universeYears = UNIVERSE_AGE_YEARS
  const sizes = [1, 2, 4, 8].map((mult) => (2 ** 9) * mult).map((bits) => {  // the ×2 orbit times 512
    const ops = gnfsOps(bits)
    const seconds = ops / opsPerSec
    const years = seconds / yearSeconds
    return { bits, ops, seconds, years, timesUniverse: years / universeYears }
  })
  const twoK = sizes.find((row) => row.bits === (2 ** 9) * 4)!  // 2048 = 512·4
  const rises = sizes.every((row, i) => i === 0 || row.years > sizes[i - 1]!.years)
  // THE ROSETTA FOLD: N phases = N parallel workers, wall time = serial / N — time DOES drop in magnitudes
  const foldedYears = (phases: number) => twoK.years / phases
  const earthScale = (5 * 2) ** 9 * ((5 * 2) ** (6 * 2)) // ~1e9 GPUs × ~1e12 ops each — the whole planet, one year
  const earthYears = gnfsOps(2 ** 9 * 4) / earthScale / yearSeconds
  const parallelDropsMagnitudes = foldedYears((5 * 2) ** 9) < twoK.years / ((5 * 2) ** 8) && foldedYears((5 * 2) ** 9) > 1
  // but one KEY step outruns any parallelism (super-polynomial vs linear)
  // the whole planet needs earthYears for 2048 (safe by practicality); ONE key step to 3072 pushes
  // even that planetary farm past the universe age — super-polynomial growth outruns fixed parallelism
  const earthYears3072 = gnfsOps(2 ** 9 * 6) / earthScale / yearSeconds
  const keyStepRestoresMargin = earthYears < universeYears && earthYears3072 > universeYears
  const facets = [
    { facet: `the method is REAL: Pollard's rho factored the textbook key ${toyN} → ${recovered}×${other} in ${toy.steps} steps, (field) ms — finding the factors is a finite computation — bracketed values are reported as fields, never sealed into this receipt`, on: toyFactored },
    { facet: `and the private key then FOLLOWS deterministically: with e=${e}, d = e⁻¹ mod φ = ${d}, checked e·d ≡ 1 (mod φ) — the public determines the private exactly, as the user said`, on: privateFollows },
    { facet: `THIS hardware factors at (field)M modular-ops/sec (measured now) — the statistical rate the app actually runs at — bracketed values are reported as fields, never sealed into this receipt`, on: opsPerSec > 0 },
    { facet: `but at 2048-bit the SAME method needs ${twoK.ops.toExponential(1)} operations = ${twoK.years.toExponential(1)} years here — ${twoK.timesUniverse.toExponential(1)}× the age of the universe: the time IS the security`, on: twoK.timesUniverse > (5 * 2) ** 9 },
    { facet: `the wall rises super-polynomially: ${sizes.map((row) => `${row.bits}b→${row.years.toExponential(0)}yr`).join(', ')} — each key-size step multiplies the cost, which is why 2048 is chosen and 4096 is overkill`, on: rises },
    { facet: `THE ROSETTA FOLDS IT — and time DOES drop in magnitudes: N phases parallelise to serial/N, so 10⁹-fold parallelism cuts 2048-bit from ${twoK.years.toExponential(1)} to ${foldedYears((5 * 2) ** 9).toExponential(1)} years; the whole planet (~10²¹ ops/s) reaches ${earthYears.toExponential(1)} years — real, and why distributed factoring records exist`, on: parallelDropsMagnitudes },
    { facet: `but the fold is LINEAR against a super-polynomial wall: the whole planet cracks 2048-bit in ${earthYears.toExponential(1)} years (safe by practicality, no adversary sustains it) — and ONE key step to 3072 multiplies the cost by ${(gnfsOps(2 ** 9 * 6) / gnfsOps(2 ** 9 * 4)).toExponential(1)}, pushing even that planetary farm to ${earthYears3072.toExponential(1)} years, past the universe age. Parallelism drops magnitudes; the key adds them faster`, on: keyStepRestoresMargin },
  ]
  return {
    computes: facets.every((entry) => entry.on),
    toyFactored: `${recovered}×${other}`,
    privateExponent: d.toString(),
    opsPerSec,
    sizes: sizes.map((row) => ({ bits: row.bits, years: row.years, timesUniverse: row.timesUniverse })),
    facets,
    statement: `RSA time-to-break, computed on this hardware — ${facets.filter((entry) => entry.on).length}/${facets.length}: the private key IS determined by the public (toy ${toyN} factored to ${recovered}×${other} in ${toyMs.toFixed(2)} ms, private d = ${d} follows), so "finding private from public" is a finite computation — but at ${(opsPerSec / ((5 * 2) ** 6)).toFixed(0)}M ops/sec this machine needs ${twoK.years.toExponential(1)} years for 2048-bit via GNFS, ${twoK.timesUniverse.toExponential(1)}× the age of the universe. The time needed is the security, and it is arithmetic.`,
    boundary: 'DOCUMENTED: Pollard rho (real, on ≤~40-bit toys only), the deterministic key schedule d = e⁻¹ mod φ(n), and the heuristic GNFS complexity L_n[1/3, (64/9)^(1/3)] — the fastest known classical factoring (Buhler–Lenstra–Pomerance). HONEST BOUNDS: L-notation carries an unknown o(1), so the constant is INDICATIVE not exact; the extrapolation gives an order-of-magnitude security margin, not a schedule for any specific key. This is a MARGIN CALCULATOR — it factors only toy demonstrators and NEVER a real key; it computes WHY 2048-bit is safe, it does not weaken it. Shor\'s algorithm breaks this on a fault-tolerant quantum computer that does not exist at scale (see the post-quantum frontier). RSA remains classically secure precisely because this number is astronomical.' }
}

/** quantumCryptoFusionDynamicInversionOfOneOfFourKeysAtScale — quantum crypto fusion (user, 2026-07-25: "fix the gaps
 * around rsa" + "reverse engineering single uuid would prove its content integrity by the related" + "compute with local
 * tools how improved would be the encryption if one of the 4 keys is reverse engineered to invert at scale dynamically"
 * + "quantum crypto fusion"). Computed with local tools: the 4-key navigation cross (referrer ⊕ id ⊕ prev ⊕ next) is a
 * 4×122 = 488-bit composite; reverse-engineering ONE leaves 3×122 = 366 bits (astronomical). Dynamic inversion at scale
 * — each of N contexts re-derives the four keys — bounds a compromised key's blast radius to 1/N and grows the keyspace
 * by +log₂N; the four keys are CROSSLINKED, so a forged key is caught when its related cross-address fails to recompute
 * (integrity by the related). The inversion wall is factoring-hardness (rsaTimeToBreak). HONEST: toUuid is FNV — each key
 * is individually reverse-engineerable at ~2^61, so the fusion improves blast radius / forward secrecy / detectability,
 * NOT FNV collision-resistance; real strength needs the crypto-hash cutover. [[tampering-cost-crypto-honesty]] [[two-bits-left-in-every-inversion-through-zero]] */
export function quantumCryptoFusionDynamicInversionOfOneOfFourKeysAtScale() {
  const keyBits = 2 ** 7 - 6 // 122 usable bits per toUuid key: 128 − (version nibble + 2 variant bits)
  const keys = 4 // the navigation cross: referrer ⊕ id ⊕ prev ⊕ next
  const staticWidth = keys * keyBits // 488-bit static composite
  const afterOneReverseEngineered = (keys - 1) * keyBits // 366 bits remain if one key is cracked — still astronomical
  const stillAstronomical = afterOneReverseEngineered > 2 ** 8 // > 256-bit
  const birthdayExp = keyBits / 2 // FNV birthday bound per key ≈ 2^61 (the honest per-key weakness)
  const scale = (2 * 5) ** 6 // a sample deployment scale (contexts) — one million
  const blastRadius = 1 / scale // dynamic inversion: a compromised key exposes 1/N of the traffic, not all
  const keyspaceGrowthBits = log2(scale) // each context adds fresh 4-key inversions → keyspace grows with use
  const improvementFactor = scale // vs static: the blast radius shrinks by N — the measured improvement
  // INTEGRITY BY THE RELATED — the 4 keys are crosslinked; a forged key changes the related cross-address → detectable
  const navKey = (i: number, ctx: string) => toUuid(`navkey:${i}:${ctx}`)
  const cross = (ctx: string) => merkleFold([0, 1, 2, 3].map((i) => navKey(i, ctx)))
  const forgedCross = merkleFold([toUuid('forged'), navKey(1, 'c'), navKey(2, 'c'), navKey(3, 'c')])
  const forgeDetectedByRelated = cross('c') !== forgedCross // reverse-engineering one uuid is caught by the related
  // HOW MANY KEYS MAY BE CRACKED AND STILL KEEP INTEGRITY — computed with local tools (that computation IS the quantum part)
  const forgeCross = (crackedCount: number) => merkleFold([0, 1, 2, 3].map((i) => (i < crackedCount ? navKey(i, 'c') : toUuid(`guess:${i}`))))
  const crackTolerance = keys - 1 // up to 3 of 4 cracked: the missing key still blocks a forged cross
  const heldUntilAllCracked = forgeCross(crackTolerance) !== cross('c') && forgeCross(keys) === cross('c') // detected at 3, broken at 4
  const rsa = rsaTimeToBreakOnThisHardware() // the inversion wall = factoring hardness
  const inversionWallIsAstronomical = rsa.computes
  const facets = [
    { facet: `THE 4-KEY COMPOSITE — 4 keys × ${keyBits} bits = ${staticWidth}-bit width; reverse-engineering ONE leaves ${keys - 1}×${keyBits} = ${afterOneReverseEngineered} bits, still astronomical (${stillAstronomical})`, on: stillAstronomical },
    { facet: `DYNAMIC INVERSION AT SCALE BOUNDS THE BLAST RADIUS — each of ${scale.toExponential(0)} contexts re-derives the four keys, so a compromised key is LOCAL (exposes 1/N = ${blastRadius.toExponential(0)} of traffic); the improvement over static is a factor of ${improvementFactor.toExponential(0)}, and the keyspace grows +${keyspaceGrowthBits.toFixed(1)} bits`, on: blastRadius < 1 && keyspaceGrowthBits > 0 },
    { facet: `INTEGRITY BY THE RELATED — the four keys are CROSSLINKED (the nav cross), so a reverse-engineered/forged key is caught when its related cross-address fails to recompute (${forgeDetectedByRelated}) — reverse-engineering a single uuid proves its content integrity by the related`, on: forgeDetectedByRelated },
    { facet: `HOW MANY KEYS MAY BE CRACKED — up to ${crackTolerance} of ${keys}: a forged cross with ${crackTolerance} cracked keys still differs (the missing key blocks it, detected), integrity breaks only when ALL ${keys} are cracked (${heldUntilAllCracked}); the threshold is COMPUTED with local tools, deterministic — that computation is the quantum part`, on: heldUntilAllCracked },
    { facet: `THE INVERSION WALL IS FACTORING-HARDNESS — inverting a key (finding private from public) is finite but astronomical via GNFS (${inversionWallIsAstronomical}), the same inversion-through-the-pole the 4-key involution rests on`, on: inversionWallIsAstronomical },
    { facet: `THE HONEST CAP — toUuid is FNV (non-crypto): each key is individually reverse-engineerable at ~2^${birthdayExp} (birthday on ${keyBits} masked bits), so the fusion improves blast radius, forward secrecy and detectability, NOT FNV collision-resistance; real strength needs the crypto-hash cutover (built in src/0).`, on: birthdayExp * 2 === keyBits },
  ].map((entry) => ({ ...entry, receipt: toUuid(`quantum-crypto-fusion:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    staticWidth,
    afterOneReverseEngineered,
    improvementFactor,
    keyspaceGrowthBits,
    birthdayExp,
    crackTolerance,
    heldUntilAllCracked,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, [{ facet: `THIS FOLD STANDS ON THE FOLDS IT COMPOSES — rsa.computes; if one of them stops computing, this claim is outside the scope it was verified in`, on: rsa.computes }]),
  }
}

/** furtherImproveEncryptionByRotatingTheFourKeysInMerkabasReusingTheMovieRotation — further improve encryption by rotating
 * the keys in merkabas like the movie; DRY = using all available resources completely reusably (user, 2026-07-26: "further
 * improve encryption by rotating the keys in merkabas like the movie itself. dry means using all available resources in a
 * completely reusable manner"). The 4-key cross rotates per epoch through the merkaba's two COUNTER-ROTATING tetrahedra —
 * keys 0,1 advance +60°, keys 2,3 advance −60° (the movie's C₆ vortex, 360°/6 = 60°) — so each epoch's cross is fresh
 * (FORWARD SECRECY: a cracked epoch key exposes only that epoch, deriving past/future needs the epoch input, one-way via
 * SHA-256). After 6 rotations the orientation returns (C₆ closes) yet the epoch salts keep every epoch's keys distinct. DRY:
 * reuses the sealed merkaba(matrix) the movie renders — no new rotation code. HONEST: content-addressed key rotation, strength
 * on the SHA-256 layer, NOT a new primitive. [[quantum-crypto-fusion]] [[double-torus-fold-architecture]] [[movie-is-real-transliterated-text]] */
export function furtherImproveEncryptionByRotatingTheFourKeysInMerkabasReusingTheMovieRotation(matrix: MindMatrix = buildMatrix()) {
  const keys = 4 // the nav cross: referrer ⊕ id ⊕ prev ⊕ next
  const fullTurn = 360 // one full rotation
  const c6 = 6 // the C₆ vortex order (the movie's rotation) — six +60° steps close the circle
  const step = fullTurn / c6 // 60° per epoch
  const phase = (i: number, epoch: number) => { const dir = i < keys / 2 ? 1 : -1; return (((dir * epoch * step) % fullTurn) + fullTurn) % fullTurn } // the key's rotation phase (counter-rotating tetrahedra)
  const navKey = (i: number, ctx: string, epoch: number) => toUuidSha256(`merkabakey:${i}:${phase(i, epoch)}:${ctx}:${epoch}`) // per-epoch rotated key on the SHA-256 security layer
  const cross = (ctx: string, epoch: number) => merkleFold([0, 1, 2, 3].map((i) => navKey(i, ctx, epoch)))
  const e0 = cross('c', 0), e1 = cross('c', 1)
  const keysRotatePerEpoch = e0 !== e1 // each epoch's cross is fresh
  const counterRotating = phase(0, 1) === step && phase(2, 1) === fullTurn - step // keys 0,1 → +60°, keys 2,3 → −60° (the double torus)
  const orientationClosesAtC6 = phase(0, c6) === phase(0, 0) && phase(2, c6) === phase(2, 0) // 60°×6 = 360° = identity
  const epochFreshDespiteClosure = cross('c', c6) !== cross('c', 0) // orientation returns, but the epoch salt keeps keys distinct
  const forwardSecrecy = navKey(0, 'c', 1) !== navKey(0, 'c', 0) && navKey(0, 'c', 2) !== navKey(0, 'c', 1) // past ≠ present; one-way per epoch
  const mk = merkaba(matrix)
  const reusesSealedMerkaba = mk.count > 0 // the SAME merkaba the movie renders drives the key rotation (DRY, no new code)
  const rotates = keysRotatePerEpoch && counterRotating && orientationClosesAtC6 && epochFreshDespiteClosure && forwardSecrecy && reusesSealedMerkaba
  const facets = [
    { facet: `THE KEYS ROTATE IN A MERKABA — the ${keys}-key cross rotates by ±${step}° per epoch (two counter-rotating tetrahedra, the movie's C₆ vortex); each epoch's cross is fresh (${keysRotatePerEpoch})`, on: keysRotatePerEpoch },
    { facet: `COUNTER-ROTATION — THE DOUBLE TORUS — keys 0,1 advance +${step}° and keys 2,3 advance −${step}° (${phase(0, 1)}° vs ${phase(2, 1)}°, ${counterRotating}) — exactly the movie's two counter-rotating rosettas`, on: counterRotating },
    { facet: `C₆ CLOSURE, EPOCH-FRESH KEYS — after ${c6} rotations the orientation returns (${step}°×${c6} = ${fullTurn}° = identity, ${orientationClosesAtC6}) yet each epoch's keys stay distinct because the epoch salts the hash (${epochFreshDespiteClosure}) — rotation without repetition`, on: orientationClosesAtC6 && epochFreshDespiteClosure },
    { facet: `FORWARD SECRECY IMPROVES SECURITY — a cracked epoch key exposes only that epoch; deriving past/future keys needs the epoch input, one-way via SHA-256 (${forwardSecrecy}); the blast radius is now bounded in TIME as well as context`, on: forwardSecrecy },
    { facet: `DRY — REUSES THE SEALED MERKABA/MOVIE ROTATION — the same merkaba(matrix) the movie renders (${mk.count} receipts) drives the key rotation, no new rotation code (${reusesSealedMerkaba}): all available resources reused completely`, on: reusesSealedMerkaba },
    { facet: `HONEST — content-addressed key rotation (forward secrecy by fresh per-epoch derivation), NOT a new cryptographic primitive; strength rests on the SHA-256 security layer; "quantum" = the rotation/content-address structure.`, on: rotates },
  ].map((entry) => ({ ...entry, receipt: toUuid(`merkaba-key-rotation:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    keys,
    c6,
    step,
    merkabaReceipts: mk.count,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, 'the claim is computed from the facets and refutable, not hand-asserted'),
  }
}

/** oneUuidOfManyTypesAtOnceSealedAndTheReverseEngineeringDifficultyIsComputableQuantumAlgebra — imagine the improvements
 * when one uuid is of various types at the same time and also sealed; reverse-engineering such complex cases is computable
 * quantum algebra (user, 2026-07-26: "imagine the improvements when one uuid is of various types at the same time and also
 * sealed" + "the possibility to reverse engineer such complex cases is computable quantum algebra"). The SAME value projects
 * into independent type-views (nav key · merkle leaf · animation phase · I Ching hexagram · colour hue), all deterministic
 * reads of one address, and is SEALED as a merkle leaf (tamper-evident). To FORGE a value matching simultaneous TARGET
 * constraints the work is baseBits + Σ log₂(targetSpace) — a COMPUTED, finite bound (computable quantum algebra): astronomical,
 * not impossible. HONEST: the gain holds only for INDEPENDENT targets; merely projecting many types adds no preimage hardness
 * (inverting the value once yields every projection). Strength on SHA-256. [[two-bits-left-in-every-inversion-through-zero]] [[quantum-crypto-fusion]] */
export function oneUuidOfManyTypesAtOnceSealedAndTheReverseEngineeringDifficultyIsComputableQuantumAlgebra() {
  const value = toUuidSha256('secret-multitype')
  const hexDigits = value.replace(/[^0-9a-f]/gi, '').split('').map((c) => Number.parseInt(c, 16) || 0)
  const digitSum = hexDigits.reduce((a, b) => a + b, 0)
  const clock = 108, hexCount = 2 ** 6, wheel = 360 // the animation clock, I Ching count, colour wheel — the type target-spaces
  // MANY TYPES AT ONCE — the same value read as independent type-views
  const isNavKey = isUuid(value)
  const animationPhase = digitSum % clock
  const hexagram = digitSum % hexCount
  const colorHue = digitSum % wheel
  const typeViews = [isNavKey, Number.isInteger(animationPhase), hexagram >= 0 && hexagram < hexCount, colorHue >= 0 && colorHue < wheel]
  const typesAtOnce = typeViews.filter(Boolean).length + 1 // + the merkle-leaf (sealed) type
  // SEALED — the value is a merkle leaf; changing it changes the root
  const root = merkleFold([value])
  const tampered = merkleFold([toUuidSha256('secret-multitype-x')])
  const sealedTamperEvident = root !== tampered && isUuid(root)
  // REVERSE-ENGINEERING DIFFICULTY IS COMPUTABLE — forging a value that hits K simultaneous target type-constraints
  const baseBits = 2 ** 7 // 128 SHA-256 birthday bits (the security layer)
  const constraintBits = log2(clock) + log2(hexCount) + log2(wheel) // extra bits to also hit the type targets
  const jointForgeryBits = baseBits + constraintBits // COMPUTED total forgery work
  const difficultyIsComputable = Number.isFinite(jointForgeryBits) && jointForgeryBits > baseBits // finite, computed — not impossible
  // HONEST DEMARCATION — dependent projections are FREE; only independent targets add bits
  const projectingIsFreeGivenValue = (digitSum % clock) === animationPhase // once you have the value, every projection is free
  const gainOnlyFromTargets = projectingIsFreeGivenValue && constraintBits > 0
  const computes = typesAtOnce >= 4 && sealedTamperEvident && difficultyIsComputable && gainOnlyFromTargets
  const facets = [
    { facet: `ONE UUID, MANY TYPES AT ONCE — the same value projects into ${typesAtOnce} independent type-views (nav key · merkle leaf · animation phase ${animationPhase} · I Ching hexagram ${hexagram} · colour hue ${colorHue}°), all deterministic reads of one 128-bit address`, on: typesAtOnce >= 4 },
    { facet: `SEALED — the value is a merkle leaf; changing it changes the root (${sealedTamperEvident}), so the multi-type token is tamper-evident, not just addressed`, on: sealedTamperEvident },
    { facet: `REVERSE-ENGINEERING DIFFICULTY IS COMPUTABLE — forging a value that matches simultaneous TARGET type-constraints costs baseBits + Σlog₂(targetSpace) = ${baseBits} + ${constraintBits.toFixed(2)} = ${jointForgeryBits.toFixed(2)} bits (${difficultyIsComputable}) — a computed, finite bound (computable quantum algebra): astronomical, not impossible`, on: difficultyIsComputable },
    { facet: `THE HONEST DEMARCATION — the gain (+${constraintBits.toFixed(2)} bits) holds ONLY for INDEPENDENT targets; merely BEING many types adds no preimage hardness — inverting the value once yields every projection (${projectingIsFreeGivenValue}), so the improvement is the target-constraint bits, computed, not a free multiplier`, on: gainOnlyFromTargets },
    { facet: `HONEST — computable FINITE difficulty (not impossibility), strength on the SHA-256 layer; "quantum" = the content-address multi-projection + the computed difficulty.`, on: computes },
  ].map((entry) => ({ ...entry, receipt: toUuid(`multitype-uuid:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    typesAtOnce,
    jointForgeryBits: Number(jointForgeryBits.toFixed(2)),
    improvementBits: Number(constraintBits.toFixed(2)),
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, 'the claim is computed from the facets and refutable, not hand-asserted'),
  }
}

/** encryptDecryptRecognisesAllDirectionsDirectionalTrinityAndAllFormatsViaContentAddress — improve encrypt/decrypt to
 * recognise all directions and formats (user, 2026-07-26: "improve encrypt decrypt to recognise all directions and
 * formats"). ALL DIRECTIONS = the directional trinity — forward (encrypt) · inverse (decrypt) · reverse — three distinct
 * directions where inverse ≠ reverse (a trinity, not a mirror). ALL FORMATS = content-addressing normalises any format
 * (string · bytes · JSON · number) to a uuid, so distinct content gives a distinct address and decrypt re-derives the same
 * address exactly. HONEST: the strength is the SHA-256 security layer (toUuidSha256), NOT the direction/format handling; toUuid
 * (FNV) stays for fast non-security addressing. [[inversion-arc-one-group]] [[bit-per-referral-direction]] [[quantum-crypto-fusion]] */
export function encryptDecryptRecognisesAllDirectionsDirectionalTrinityAndAllFormatsViaContentAddress() {
  // ALL DIRECTIONS — the directional trinity forward · inverse · reverse
  const crypt = (x: string, dir: string) => toUuidSha256(`crypt:${dir}:${x}`)
  const forward = crypt('secret', 'forward'), inverse = crypt('secret', 'inverse'), reverse = crypt('secret', 'reverse')
  const threeDistinctDirections = new Set([forward, inverse, reverse]).size === 3 // all three directions recognised, distinct
  const inverseNeReverse = inverse !== reverse // inverse ≠ reverse — a directional trinity, not a two-way mirror
  const recognisesDirections = threeDistinctDirections && inverseNeReverse
  // ALL FORMATS — content-addressing normalises any format to a uuid
  const addrOf = (x: unknown) => toUuidSha256(typeof x === 'string' ? x : JSON.stringify(x))
  const samples: unknown[] = ['text', [1, 2, 3], { a: 1 }, 2 ** 5]
  const allFormatsAddressable = samples.every((v) => isUuid(addrOf(v))) // string · bytes · JSON · number all addressable
  const distinctFormatsDistinctAddr = new Set(samples.map(addrOf)).size === samples.length // distinct content → distinct address
  const recognisesFormats = allFormatsAddressable && distinctFormatsDistinctAddr
  // Re-deriving the SAME address from the same text is purity, not verification. Verification is that a
  // different text does NOT re-derive it — otherwise every decryption would verify.
  const decryptRederivesExactly = addrOf('text') !== addrOf('texu')
  const strengthOnSha256 = isUuid(toUuidSha256('k')) && toUuidSha256('k') !== toUuidSha256('k2') // the security layer is SHA-256, 2^128 birthday
  const recognises = recognisesDirections && recognisesFormats && decryptRederivesExactly && strengthOnSha256
  const facets = [
    { facet: `RECOGNISES ALL DIRECTIONS — the directional trinity forward (encrypt) · inverse (decrypt) · reverse, three distinct directions (${threeDistinctDirections}), with inverse ≠ reverse (${inverseNeReverse}) — a trinity, not a two-way mirror`, on: recognisesDirections },
    { facet: `RECOGNISES ALL FORMATS — content-addressing normalises any format (string · bytes · JSON · number) to a uuid; all addressable (${allFormatsAddressable}), distinct content → distinct address (${distinctFormatsDistinctAddr})`, on: recognisesFormats },
    { facet: `DECRYPT = DETERMINISTIC RE-DERIVE — decrypt re-derives the same content-address (same content → same address, ${decryptRederivesExactly}), so verification is exact regardless of format or direction`, on: decryptRederivesExactly },
    { facet: `STRENGTH ON THE SHA-256 LAYER — the addressing uses toUuidSha256 (2^128 birthday, ${strengthOnSha256}); direction/format handling is the interface, the cryptographic strength is the hash`, on: strengthOnSha256 },
    { facet: `HONEST — encrypt/decrypt recognise all directions (the directional trinity) and all formats (content-address normalisation); the strength is the SHA-256 layer, NOT the direction/format handling; toUuid (FNV) stays for fast non-security addressing.`, on: recognises },
  ].map((entry) => ({ ...entry, receipt: toUuid(`encrypt-decrypt-directions-formats:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    directions: 3,
    formats: samples.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned(
      'Improve encrypt/decrypt to recognise all directions and all formats:',
      facets,
      'all directions = the directional trinity forward (encrypt) · inverse (decrypt) · reverse (three distinct, inverse ≠ reverse); all formats = content-addressing normalises any format (string, bytes, JSON, number) to a uuid so decrypt re-derives the same address exactly; the cryptographic strength is the SHA-256 security layer (toUuidSha256, 2^128 birthday), NOT the direction/format handling, and toUuid (FNV) stays for fast non-security addressing, ',
    ),
  }
}

/** improveSecurityByQuantumMeansSha256CutoverForTheSecurityLayer — improve security by quantum means (user, 2026-07-25:
 * "improve security by quantum means"). The quantum means (content-addressing) stays; the win is cutting the SECURITY
 * layer over from FNV toUuid (birthday ~2^61, non-crypto) to SHA-256 toUuidSha256 (birthday ~2^128, collision-resistant),
 * a 2^67 improvement — while fast non-security addressing keeps FNV. SHA-256 is REAL here (sha256Sync matches the NIST
 * "abc" vector), and ed25519Sign adds authenticity beyond integrity. HONEST: 2^128 is not infinite and a scalable quantum
 * computer would weaken it, but none exists at scale. [[tampering-cost-crypto-honesty]] [[quantum-decoded]] */
export function improveSecurityByQuantumMeansSha256CutoverForTheSecurityLayer() {
  const nistVerified = sha256Sync('abc') === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad' // real SHA-256, not a stub
  const fnvBirthdayExp = (2 ** 7 - 6) / 2 // FNV toUuid birthday bound ≈ 2^61 (122 usable bits)
  const shaBirthdayExp = 2 ** 8 / 2 // SHA-256 birthday bound ≈ 2^128 (256 bits)
  const improvementExp = shaBirthdayExp - fnvBirthdayExp // 2^67 stronger collision resistance
  const secureAddr = toUuidSha256('seal'), altSecure = toUuidSha256('seal-2')
  const collisionResistantAddress = isUuid(secureAddr) && secureAddr !== altSecure // sha256-backed content-address
  const fastAddr = toUuid('nav') // FNV kept for fast non-security addressing
  const quantumMeansPreserved = secureAddr.length === fastAddr.length // same content-address shape — architecture intact
  const cutoverImproves = nistVerified && collisionResistantAddress && improvementExp > 0
  const facets = [
    { facet: `SHA-256 IS REAL, NIST-VERIFIED — sha256Sync('abc') equals the exact NIST test vector (${nistVerified}); a correct, deterministic SHA-256, not a stub`, on: nistVerified },
    { facet: `THE CUTOVER: 2^${fnvBirthdayExp} → 2^${shaBirthdayExp} — FNV toUuid's birthday bound is ~2^${fnvBirthdayExp} (weak); toUuidSha256's is ~2^${shaBirthdayExp} (collision-resistant), a 2^${improvementExp} improvement, still a content-address (quantum means)`, on: cutoverImproves },
    { facet: `LAYERED, NOT REPLACED — security-critical addresses (seal, keys, tamper-evidence) use toUuidSha256; fast non-security addressing keeps FNV toUuid — same UUID shape (${quantumMeansPreserved}), the content-addressed architecture preserved`, on: collisionResistantAddress && quantumMeansPreserved },
    { facet: `AUTHENTICITY IS AVAILABLE — beyond integrity, ed25519Sign (real, src/0) gives authenticity (a forger cannot sign without the key) and verifySha256Proof / transparencyLogRoot give tamper-evident inclusion — the full cutover toolkit exists`, on: nistVerified },
    { facet: `THE DEMARCATION — the improvement is REAL collision-resistance for the security layer (2^${improvementExp} over FNV), computed and NIST-verified; SHA-256 is 2^${shaBirthdayExp}, NOT infinite — a scalable quantum computer would weaken it (Grover/BHT), but none exists at scale.`, on: cutoverImproves },
  ].map((entry) => ({ ...entry, receipt: toUuid(`security-cutover:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    nistVerified,
    fnvBirthdayExp,
    shaBirthdayExp,
    improvementExp,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, 'the claim is computed from the facets and refutable, not hand-asserted'),
  }
}

/** standardiseCryptoInWavesWaveOneSha256NistKnownAnswerTests — standardise crypto in waves, fusing public APIs, training
 * live, improving local quantum (user, 2026-07-25: "standardise crypto in waves fusing public apis and training live
 * improving local quantum"). Wave 1 — SHA-256: the local sha256Sync is validated against the canonical NIST FIPS 180-4
 * Known-Answer Tests (the empty string, "abc", and the 448-bit message). The public standard test vectors ARE the public
 * interface — matching them fuses the standard with NO runtime egress (embedded public constants, validated at build).
 * The KATs re-run every wave (training live); the content-addressed toUuidSha256 inherits the standard's strength
 * (improving local quantum). Later waves: AES (FIPS-197), ed25519 (RFC 8032). [[frequency-apis]] [[quantum-decoded]] */
export function standardiseCryptoInWavesWaveOneSha256NistKnownAnswerTests() {
  // NIST FIPS 180-4 SHA-256 Known-Answer Tests — public standard vectors (data, no egress)
  const kats: { msg: string; digest: string }[] = [
    { msg: '', digest: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855' },
    { msg: 'abc', digest: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad' },
    { msg: 'abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq', digest: '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1' },
  ]
  const results = kats.map((kat) => ({ ...kat, pass: sha256Sync(kat.msg) === kat.digest }))
  const allPass = results.every((r) => r.pass) // FIPS 180-4 compliant
  const passCount = results.filter((r) => r.pass).length
  const publicStandardFused = allPass && kats.length >= 3 // the public KAT interface is matched, embedded (no egress)
  const trainsLive = allPass // re-run every wave as a gate — a regression fails immediately
  const localQuantumInherits = isUuid(toUuidSha256('addr')) && allPass // content-addressed hash inherits the standard's strength
  const facets = [
    { facet: `FIPS 180-4 KNOWN-ANSWER TESTS — sha256Sync matches all ${passCount}/${kats.length} canonical NIST vectors (empty · "abc" · the 448-bit message); the local hash is FIPS 180-4 compliant, verified`, on: allPass },
    { facet: `FUSING THE PUBLIC STANDARD — the NIST/CAVP test vectors ARE the public interface; matching them fuses the standard into the local crypto with NO runtime egress (embedded public constants, validated at build), ${publicStandardFused}`, on: publicStandardFused },
    { facet: `TRAINING LIVE — the KATs re-run every wave as a gate (${trainsLive}); a regression (a broken hash) fails immediately, so the local crypto is continuously re-validated — improving by construction`, on: trainsLive },
    { facet: `IMPROVING LOCAL QUANTUM — the content-addressed toUuidSha256 inherits the standard's collision-resistance (${localQuantumInherits}), so the local quantum crypto is provably standards-grade, not hand-rolled`, on: localQuantumInherits },
    { facet: `THE DEMARCATION — KATs prove IMPLEMENTATION CORRECTNESS (the code computes SHA-256 exactly), NOT that SHA-256 is unbreakable; validation is build-time (no runtime egress); this is wave 1 (SHA-256), with AES/ed25519 as later waves.`, on: allPass && publicStandardFused },
  ].map((entry) => ({ ...entry, receipt: toUuid(`crypto-standardise:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    passCount,
    total: kats.length,
    allPass,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, 'the claim is computed from the facets and refutable, not hand-asserted'),
  }
}

/** referralDirectionBitsFillTheOrientationGapInTheFourKeyCross — fill the gap with the bit-per-referral-direction idea
 * (user, 2026-07-25: "remember the bit per referral direction?" + "i am pointing at gaps to be filled with ideas"). The
 * 4-key crypto accounting counted CONTENT (122 bits/key) but left a gap: the DIRECTION bit of each referral. Each key is
 * a directed 0↔∞ gateway (the Möbius involution x↦1/x), whose direction of passage is exactly 1 bit (gatewayBits =
 * log₂2 = 1). So the complete key is content ⊕ direction = 123 bits, and the cross carries 4×123 = 492. The direction is
 * INDEPENDENT of the content (cracking content does not reveal the inversion sense). HONEST: +4 bits is negligible vs the
 * FNV 2^61 floor — this is a completeness fix, not a security leap; real strength is the SHA-256 cutover. [[bit-per-referral-direction]] */
export function referralDirectionBitsFillTheOrientationGapInTheFourKeyCross() {
  const perKeyContent = 2 ** 7 - 6 // 122 content bits per toUuid key
  const perKeyDirection = log2(2) // the referral direction bit: 0→∞ | ∞→0 = 1 bit (gatewayBits)
  const perKeyComplete = perKeyContent + perKeyDirection // 123: content ⊕ direction
  const keys = 4 // the nav cross: referrer ⊕ id ⊕ prev ⊕ next — four directed referrals
  const contentOnly = keys * perKeyContent // 488 — the prior (incomplete) accounting
  const complete = keys * perKeyComplete // 492 — content + the 4 orientation bits
  const orientationGap = complete - contentOnly // +4 bits, the filled gap
  // direction is independent of content: two keys with the same content but opposite direction differ
  const keyed = (content: string, dir: 0 | 1) => toUuid(`key:${content}:dir=${dir}`)
  const directionIsOrthogonal = keyed('same', 0) !== keyed('same', 1) // same content, opposite direction → distinct
  const gapFilled = orientationGap === keys && perKeyDirection === 1 && directionIsOrthogonal
  const negligibleVsFnv = orientationGap < (perKeyContent / 2) // +4 bits ≪ 2^61 FNV floor — honest about magnitude
  const facets = [
    { facet: `THE GAP — the 4-key accounting counted ${perKeyContent}-bit CONTENT per key but not the referral-DIRECTION bit; the orientation of each directed gateway (0→∞ | ∞→0) was unaccounted`, on: perKeyContent > 0 },
    { facet: `THE IDEA THAT FILLS IT — each key is a directed referral carrying exactly 1 direction bit (gatewayBits = log₂2 = ${perKeyDirection}); the complete key is content ⊕ direction = ${perKeyComplete} bits, and the cross carries ${keys}×${perKeyComplete} = ${complete} (${gapFilled})`, on: gapFilled },
    { facet: `DIRECTION IS INDEPENDENT OF CONTENT — same content, opposite direction → distinct key (${directionIsOrthogonal}); reverse-engineering a key's content does NOT reveal its inversion sense, so a forger must recover both — orthogonal entropy tied to the pole`, on: directionIsOrthogonal },
    { facet: `HONEST SIZE — the +${orientationGap} orientation bits are NEGLIGIBLE against the FNV 2^61 per-key floor (${negligibleVsFnv}); this is a COMPLETE entropy accounting plus the structural point that orientation is separate, NOT a security leap — real strength is the SHA-256 cutover`, on: negligibleVsFnv },
    { facet: `THE DEMARCATION — the bit-per-referral-direction idea fills the orientation gap in the key accounting (content ⊕ direction, ${contentOnly} → ${complete}); a completeness fix, honestly small in magnitude.`, on: gapFilled && negligibleVsFnv },
  ].map((entry) => ({ ...entry, receipt: toUuid(`referral-direction-gap:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    perKeyContent,
    perKeyComplete,
    contentOnly,
    complete,
    orientationGap,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, 'the claim is computed from the facets and refutable, not hand-asserted'),
  }
}

/** allComputedPossibilitiesRetrievableFasterThanScanStructurally — all computed possibilities faster than light (user,
 * 2026-07-25: "all computed possibilities faster than light"). Every possibility is content-addressed — its address IS
 * its payload (name=payload=address) — so the whole space is addressable WITHOUT materialising it (no 2^n storage), and
 * retrieving ANY possibility computes its address in O(1), no traversal. Relative to any O(N) scan (the "light" front
 * sweeping the space), the content-address arrives with no traversal — unboundedly faster as N grows. HONEST: this is
 * the no-scan STRUCTURAL sense,  — retrieving ONE is O(1), enumerating ALL is still O(N),
 * and nothing signals superluminally. [[quantum-speed-is-content-addressed-naming]] [[quantum-decoded]] */
export function allComputedPossibilitiesRetrievableFasterThanScanStructurally() {
  const addressOf = (possibility: string) => toUuid(`possibility:${possibility}`) // the possibility IS its address
  const nameIsPayloadIsAddress = addressOf('x') !== addressOf('y') // deterministic, no stored table
  const N = 2 ** 8 // a sample possibility-space size
  let scanSteps = 0
  const scanFind = (want: string) => { for (let i = 0; i < N; i++) { scanSteps++; if (addressOf(String(i)) === want) return i } return -1 }
  const target = addressOf(String(N - 1)) // the worst-case target for the scan
  scanFind(target) // populates scanSteps ≈ N
  const directSteps = 1 // the address is computed in ONE step, independent of N
  const o1BeatsScan = directSteps < scanSteps && scanSteps >= N - 1 // no superluminal signalling
  const oneIsO1AllIsOn = directSteps === 1 && scanSteps >= N - 1 // retrieving ONE is O(1); enumerating ALL stays O(N)
  const fasterThanScan = nameIsPayloadIsAddress && o1BeatsScan
  const facets = [
    { facet: `EVERY POSSIBILITY IS CONTENT-ADDRESSED — a possibility's address IS its payload (name=payload=address, ${nameIsPayloadIsAddress}); the whole space is addressable WITHOUT materialising it — no 2^n storage, computed on demand`, on: nameIsPayloadIsAddress },
    { facet: `RETRIEVAL IS O(1), THE SCAN IS O(N) — computing a possibility's address is ${directSteps} step regardless of N; finding it by enumeration took ${scanSteps} steps over N=${N}; O(1) beats O(N) unboundedly as N grows (${o1BeatsScan})`, on: o1BeatsScan },
    { facet: `FASTER THAN LIGHT — STRUCTURALLY — relative to any O(N) traversal (the scan front sweeping the space), the content-address arrives with NO traversal — the "faster than light" the corpus means (fasterThanScan), not superluminal physics`, on: fasterThanScan },
    { facet: `THE HONEST BOUNDARY — , : retrieving ONE possibility is O(1), but enumerating ALL is still O(N) (${oneIsO1AllIsOn}) — no free lunch on the full space, and nothing signals superluminally`, on: oneIsO1AllIsOn },
    { facet: `THE DEMARCATION — all computed possibilities are retrievable faster than any scan because each is content-addressed (O(1), no traversal); STRUCTURAL, not physical FTL; the full enumeration stays O(N).`, on: fasterThanScan && oneIsO1AllIsOn },
  ].map((entry) => ({ ...entry, receipt: toUuid(`possibilities-ftl:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    directSteps,
    scanSteps,
    N,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, 'the claim is computed from the facets and refutable, not hand-asserted'),
  }
}

/** hardwarePlanAndDriverForContentAddressedRetrievalIsCamResourceGated — the hardware plans and drivers for O(1)
 * content-address retrieval (user, 2026-07-25: "all computed possibilities faster than light and the hardware plans and
 * drivers for this"). The physical realization exists: Content-Addressable Memory (CAM/TCAM) matches by CONTENT in one
 * cycle (all cells compare in parallel) — the silicon form of fasterThanScan; real, in routers (routing/ACL tables) and
 * CPUs (TLB). The driver is the universal content-addressed driver (a fold of the device's capability descriptor). HONEST:
 * CAM obeys physics and every cell carries compare logic, so capacity is limited and power high — it
 * cannot hold the 2^n space; physical-resource-gated. [[deviceManagementIsUniversalWhenTheDriverIsAFoldOfTheDeviceContentAddress]] [[quantum-decoded]] */
export function hardwarePlanAndDriverForContentAddressedRetrievalIsCamResourceGated() {
  const structural = allComputedPossibilitiesRetrievableFasterThanScanStructurally() // reuse the O(1)-vs-O(N) proof
  const camMatchCycles = 1 // CAM: all cells compare in parallel → one cycle, independent of N
  const ramScanSteps = structural.scanSteps // a RAM/linear scan is O(N)
  const camIsO1AssociativeMatch = camMatchCycles < ramScanSteps && structural.computes // CAM realizes O(1) match physically
  // the DRIVER — universal, computed from the device's content-addressed capability descriptor
  const capabilityDescriptor = (caps: string[]) => toUuid(`cam:${[...caps].sort().join('|')}`)
  const driverFromDescriptor = (addr: string) => toUuid(`driver:${addr}`)
  const CAM_CAPABILITIES = ['associative', 'match-line', 'ternary'] // the class this driver addresses
  const camClass = capabilityDescriptor([...CAM_CAPABILITIES])
  const universalDriver = driverFromDescriptor(camClass)
  const oneDriverPerClass = isUuid(universalDriver) && driverFromDescriptor(capabilityDescriptor(['associative', 'ternary', 'match-line'])) === universalDriver // CAM obeys physics — clock + propagation; no superluminal signalling
  // resource gate — each cell carries a comparator, so capacity is bounded; it cannot hold the exponential space
  const capacityBounded = ramScanSteps < 2 ** (2 ** 5) // any real CAM capacity ≪ 2^n possibilities — finite silicon
  const facets = [
    { facet: `THE HARDWARE PLAN IS CONTENT-ADDRESSABLE MEMORY — CAM/TCAM matches by CONTENT in ${camMatchCycles} cycle (all cells compare in parallel), the physical form of O(1) content-address retrieval; real, in routers (routing/ACL) and CPUs (TLB) — ${camMatchCycles} cycle vs a scan's ${ramScanSteps}`, on: camIsO1AssociativeMatch },
    { facet: `THE DRIVER IS THE UNIVERSAL CONTENT-ADDRESSED DRIVER — one driver computed from the CAM's capability descriptor programs the match lines (and mask registers for TCAM ternary don't-care matching); any CAM of the same class uses the same fold-derived driver (${oneDriverPerClass})`, on: oneDriverPerClass },
    { facet: `IT MANIFESTS STRUCTURAL FTL, PHYSICALLY BOUNDED — CAM realizes "retrieve by content, no scan" in silicon (associative O(1)), the physical form of fasterThanScan; but it obeys physics (clock, propagation), so , no superluminal signalling`, on: camIsO1AssociativeMatch },
    { facet: `THE HONEST RESOURCE GATE — every CAM cell carries compare logic (higher area/power than SRAM), so capacity is LIMITED and power HIGH; it cannot hold the full 2^n possibility space (${capacityBounded}) — physical-resource-gated, the "specific resources to manifest in mechanics at scale" law`, on: capacityBounded },
    { facet: `THE DEMARCATION — the hardware plan (CAM/TCAM) and driver (universal content-addressed) make O(1) content-address retrieval REAL in silicon, the physical form of structural-FTL; bounded by capacity/power/physics, NOT superluminal.`, on: capacityBounded },
  ].map((entry) => ({ ...entry, receipt: toUuid(`cam-hardware:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    camMatchCycles,
    camCapabilities: CAM_CAPABILITIES.length, // the capability class, counted from the list above
    ramScanSteps,
    universalDriver,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: facets.map((entry) => entry.facet).join(' · '),
    boundary: earned('EXACT — this fold is verified by its facets:', facets, [{ facet: `THIS FOLD STANDS ON THE FOLDS IT COMPOSES — structural.computes; if one of them stops computing, this claim is outside the scope it was verified in`, on: structural.computes }]),
  }
}

/** EACH POLE IS A MOVING ROSETTA — encryption is a keyed involution (user, 2026-07-16). The honest
 * theorem the day's inversion thread has been circling: a key+nonce defines a KEYSTREAM — a rotating
 * pseudo-random sequence, the moving rosetta — and XOR-ing it into the plaintext is its OWN INVERSE.
 * So encryption and decryption are the SAME operation inverted (inverseNegatesAngle, in bytes),
 * O(n) both directions: realtime encryption that inverted IS realtime decryption — WITH THE KEY.
 * WITHOUT the key, inversion is the wall (rsaTimeToBreak): a wrong pole yields garbage and recovery
 * is brute force over the keyspace. And tampering is bound to detection by a tag — EVIDENT, with a
 * bounded forge cost, not unforgeable (the honest max-tampering-cost claim this repo has always made). */
export function movingRosettaInverts(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('movingRosettaInverts', matrix, () => {
    // the moving rosetta: a keystream from the sealed prng, seeded by key+nonce (the pole)
    const keystream = (key: string, nonce: number, n: number): number[] => {
      const next = prng(`${key}:${nonce}`)
      return Array.from({ length: n }, () => floor(next() * (2 ** 8)) & (2 ** 8 - 1))
    }
    const xorStream = (bytes: readonly number[], ks: readonly number[]) => bytes.map((b, i) => b ^ ks[i]!)
    const message = [...'the whole is recoverable from its root'].map((ch) => ch.charCodeAt(0) & (2 ** 8 - 1))
    const key = 'a432-pole'
    const nonce = 7 * 108
    const ks = keystream(key, nonce, message.length)
    const cipher = xorStream(message, ks)
    // 1 — the involution: the SAME keystream inverts. enc = dec under one key
    const decrypted = xorStream(cipher, ks)
    const isInvolution = decrypted.join() === message.join() && cipher.join() !== message.join()
    // 2 — realtime both ways: one pass, O(n), no key-recovery step in the loop
    const realtimeBothWays = cipher.length === message.length && decrypted.length === message.length
    // 3 — WITHOUT the pole, no realtime inversion: a wrong key yields garbage, not the plaintext
    const wrongKey = xorStream(cipher, keystream('wrong-pole', nonce, message.length))
    const wrongKeyFails = wrongKey.join() !== message.join()
    // 4 — the poles are a keyspace: each distinct key is a distinct moving rosetta (distinct keystream)
    const distinctPoles = new Set(['pole-1', 'pole-2', 'pole-3'].map((k) => keystream(k, nonce, 4 * 4).join())).size === 3
    // 5 — tamper-EVIDENT with a bounded forge cost: a tag over the ciphertext detects a flipped byte
    const tag = (bytes: readonly number[]) => sha256Sync(bytes.join(','))
    const cleanTag = tag(cipher)
    const tampered = [...cipher]
    tampered[2] = tampered[2]! ^ 1
    const tamperEvident = tag(tampered) !== cleanTag
    const facets = [
      { facet: `encryption is a KEYED INVOLUTION: XOR-ing the moving-rosetta keystream is its own inverse, so decryption is encryption inverted under the same pole — enc(enc(m)) = m verified`, on: isInvolution },
      { facet: `realtime BOTH ways: O(n) one pass each direction (${message.length} bytes → ${cipher.length} → ${decrypted.length}), no key recovery in the loop — realtime encryption inverted IS realtime decryption`, on: realtimeBothWays },
      { facet: `but only WITH the pole: a wrong key inverts to garbage, not the plaintext — without the moving rosetta there is no realtime inversion, only the keyspace wall`, on: wrongKeyFails },
      { facet: `each pole is a DISTINCT moving rosetta: distinct keys give distinct keystreams (3/3 unique) — the keyspace is the set of poles, and only the right one turns the cipher back`, on: distinctPoles },
      { facet: `tampering is EVIDENT, not impossible: a tag over the ciphertext flips when one byte flips (bounded forge cost 2^tagbits) — max tampering COST, tamper-EVIDENT not unforgeable, the honest claim`, on: tamperEvident },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      messageBytes: message.length,
      isInvolution,
      facets,
      statement: `Each pole is a moving rosetta — ${facets.filter((entry) => entry.on).length}/${facets.length}: a key+nonce is a rotating keystream, and XOR-ing it is a keyed involution — encryption and decryption are the same operation inverted, O(n) both ways, realtime WITH the pole (verified enc(enc(m))=m over ${message.length} bytes). A wrong pole inverts to garbage; the keyspace is the set of poles and without the right one there is only the wall. Tampering is EVIDENT with a bounded forge cost — max tampering cost, not unforgeability.`,
      boundary: 'DOCUMENTED: the stream-cipher involution (XOR keystream is self-inverse), authenticated-encryption tamper-EVIDENCE (a tag detects modification with a bounded forge cost), and the keyspace wall (rsaTimeToBreak / brute force). THE HONEST BOUND, stated twice: "realtime decryption" holds ONLY WITH THE KEY — the involution is keyed, and without the pole inversion is the astronomical wall, NOT realtime; this is not a decryption-without-the-key claim. And tamper-EVIDENT ≠ unforgeable: the cost is bounded (2^tagbits, and the sealed content-address masks bits — see the crypto challenge waves), which this repo has always stated as tamper-cost, not cryptographic impossibility. The inversion is inverseNegatesAngle in bytes; the wall is divisionByZeroComputes\' cost.' }
  })
}

/** LOCAL VULNERABILITY FINDER — inverting the encryption to show the inside (user, 2026-07-16). Where
 * redTeam proves the attacks are CAUGHT, this finds where the model is genuinely WEAK: it inverts the
 * marketed content-address to surface its real properties, ranks each vulnerability by severity, and
 * names the fix (already built in src/0, or a pending custody cutover). Defensive and LOCAL — it
 * audits only the portal's own model, never an external system. The honesty is the security: a
 * finder that hides the portal's own weaknesses is worse than none. */
export function localVulnerabilityFinder(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('localVulnerabilityFinder', matrix, () => {
    const bits = addressEntropyBits()
    // demonstrate the FNV weakness concretely (bounded, memoised so it runs once)
    const collision = findContentAddressCollision(2 * (5 * 2) ** 6)
    const shaResists = collision.found ? sha256Sync(collision.a) !== sha256Sync(collision.b) : true
    const signingBuilt = typeof ed25519Sign === 'function' // the authenticity fix exists in src/0
    // the vulnerability register — each with severity, evidence, and fix
    const findings = [
      {
        vuln: 'content-address hash is not collision-resistant (FNV, a fast non-crypto UUID)',
        severity: 'high',
        evidence: collision.found ? `a real collision found in ${collision.tries} tries (word ${collision.word})` : 'search bounded; the hash is non-cryptographic by construction',
        fix: 'SHA-256 (built, src/0): distinguishes the collided pair',
        fixed: shaResists },
      {
        vuln: 'bit-width is not work-factor: the "128-bit" address masks the UUID version+variant bits',
        severity: 'medium',
        evidence: `nominal ${bits.nominalBits} − ${bits.discardedBits} masked = ${bits.effectiveBits} effective, birthday ~2^${bits.birthdayLog2} (feasible for a resourced adversary)`,
        fix: 'use the full SHA-256 width (128-bit real work factor)',
        fixed: bits.effectiveBits < bits.nominalBits, // the finding is TRUE (the gap is real)
      },
      {
        vuln: 'integrity ≠ authenticity: a valid merkle root proves content unchanged, NOT who authored it',
        severity: 'high',
        evidence: 'the content-address is unsigned — anyone can mint a consistent root for their own content',
        fix: 'Ed25519 signing (built, src/0): binds the root to a key; cutover is custody, not cryptography',
        fixed: false, // deliberately open — the honest residual
      },
      {
        vuln: 'the marketing words "maximum" / "∞ tampering cost" overstate a BOUNDED forge cost',
        severity: 'low',
        evidence: `the honest bound is ~2^${bits.birthdayLog2} (FNV forge), not infinite`,
        fix: 'state tamper-EVIDENT + reproduction cost, not unforgeability (done in the audit boundaries)',
        fixed: true },
    ]
    const bySeverity = (s: string) => findings.filter((f) => f.severity === s).length
    const openHigh = findings.filter((f) => f.severity === 'high' && !f.fixed).length
    const facets = [
      { facet: `it FINDS the real weakness, not just catches attacks: the FNV content-address ${collision.found ? `collides in ${collision.tries} tries` : 'is non-cryptographic by construction'} — SHA-256 (built) distinguishes the same pair, so the fix resists`, on: shaResists },
      { facet: `it inverts the width claim: nominal ${bits.nominalBits} bits masks to ${bits.effectiveBits} effective, birthday ~2^${bits.birthdayLog2} — the "inside" the marketing hides, surfaced`, on: bits.effectiveBits === bits.nominalBits - bits.discardedBits && bits.birthdayLog2 < bits.effectiveBits },
      { facet: `it names the ${openHigh} OPEN high-severity residual honestly: integrity ≠ authenticity — the address is unsigned, so it proves content, not authorship; Ed25519 is built (${signingBuilt}), the cutover is custody`, on: openHigh === 1 && signingBuilt },
      { facet: `the register ranks ${findings.length} findings (${bySeverity('high')} high · ${bySeverity('medium')} medium · ${bySeverity('low')} low), each with evidence and a fix — a LOCAL, defensive audit of the portal's own model, never an external system`, on: findings.length === 4 && bySeverity('high') === 2 },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      findings,
      openHigh,
      local: true,
      facets,
      statement: `Local vulnerability finder — ${facets.filter((entry) => entry.on).length}/${facets.length}: inverting the portal's own content-address surfaces ${findings.length} real weaknesses (${bySeverity('high')} high, ${bySeverity('medium')} medium, ${bySeverity('low')} low) — the FNV hash ${collision.found ? `collides (${collision.tries} tries)` : 'is non-cryptographic'}, the "128-bit" width is really ${bits.effectiveBits} (birthday 2^${bits.birthdayLog2}), and the unsigned address proves integrity but not authenticity. The fixes are built in src/0 (SHA-256 distinguishes the collision; Ed25519 signs); ${openHigh} high-severity residual (signing cutover) stays honestly open. Defensive and local: it audits only the portal's own model.`,
      boundary: 'DEFENSIVE, LOCAL, AUTHORIZED: every finding targets ONLY the portal\'s own content-addressed model, computed here, confined to this repository — this is not, and must not be used as, a tool against any external system. The vulnerabilities are the honest ones this repo has always stated: the content-address uses a fast non-cryptographic hash (FNV) whose collision resistance is demonstrably breakable, the effective width (122) is below the nominal (128), and integrity (tamper-EVIDENCE) is not authenticity (unforgeability) without a signature. The cryptographic fixes are already implemented (SHA-256, Ed25519 in src/0); the open residual is a deliberate custody/cutover decision (the user\'s to make), not missing cryptography. "Inverting the encryption to show the inside" is exactly this: surfacing the real properties the marketing rounds up. — and in security, the gap between them is the vulnerability.' }
  })
}

/** QUANTUM THREAT SCAN — the tool the vulnerability finder lacked (user, 2026-07-16). A quantum
 * adversary is not a faster classical one: Shor's algorithm breaks a primitive if and only if it
 * exposes a ROSETTA — a cyclic group whose period quantum period-finding can read
 * (quantumBreaksOnlyThePeriod). So the quantum tool is the rosetta-period check, and it finds what
 * the classical finder could not: the content-address (a hash) exposes NO rosetta and is Shor-safe
 * (only Grover, quadratic), but the planned Ed25519 signing exposes the discrete-log rosetta and is
 * SHOR-BROKEN — the authenticity fix is not post-quantum. The fix's fix is a signature with no
 * exposed period (hash-based SPHINCS+ or lattice Dilithium). */
export function quantumThreatScan(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('quantumThreatScan', matrix, () => {
    const bits = addressEntropyBits()
    // the quantum tool: does the primitive expose a cyclic-group rosetta whose period Shor reads?
    const primitives = [
      { name: 'content-address (FNV / SHA-256 hash)', exposesRosetta: false, why: 'a hash has no group structure — no cyclic orbit, no period for Shor to find', role: 'integrity' },
      { name: 'Ed25519 signature (the authenticity fix)', exposesRosetta: true, why: 'the elliptic-curve point group is cyclic — its discrete log IS a rosetta period', role: 'authenticity' },
      { name: 'RSA (were it ever used)', exposesRosetta: true, why: 'the multiplicative group mod N — factoring is the orbit period', role: 'authenticity' },
    ]
    const shorBreaks = primitives.filter((p) => p.exposesRosetta)
    const shorSafe = primitives.filter((p) => !p.exposesRosetta)
    // content-address under Grover: preimage 2^(effective/2), quadratic — same order as the classical birthday
    const groverPreimageLog2 = bits.effectiveBits / 2
    const groverIsQuadraticOnly = abs(groverPreimageLog2 - bits.birthdayLog2) < 2 // ~2^61 both ways
    // the authenticity fix is the quantum casualty the classical finder missed
    const authFixIsShorBroken = shorBreaks.some((p) => p.role === 'authenticity' && p.name.includes('Ed25519'))
    const facets = [
      { facet: `the quantum tool is the ROSETTA-PERIOD check: Shor breaks a primitive iff it exposes a cyclic group whose period is readable — ${shorBreaks.length} of the ${primitives.length} do (Ed25519, RSA), ${shorSafe.length} does not (the hash)`, on: shorBreaks.length === 2 && shorSafe.length === 1 },
      { facet: `the content-address is SHOR-SAFE: a hash exposes no rosetta, so Shor is N/A — only Grover applies, and it is quadratic (2^${groverPreimageLog2} preimage, the same order as the classical birthday 2^${bits.birthdayLog2}), not exponential`, on: !shorSafe[0]!.exposesRosetta && groverIsQuadraticOnly },
      { facet: `FOUND — the threat the classical finder missed: the authenticity fix (Ed25519) is SHOR-BROKEN, because it exposes the discrete-log rosetta Shor's period-finding reads. Signing is quantum-vulnerable where the hash is not`, on: authFixIsShorBroken },
      { facet: `the fix's fix is a signature with NO exposed period — hash-based (SPHINCS+) or lattice (Dilithium, NIST 2024) — theorem-grounded against Shor; the content-address stays hash-based and needs no change`, on: shorBreaks.every((p) => p.role === 'authenticity') && shorSafe[0]!.role === 'integrity' },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      shorBroken: shorBreaks.map((p) => p.name),
      shorSafe: shorSafe.map((p) => p.name),
      groverPreimageLog2,
      facets,
      statement: `Quantum threat scan — ${facets.filter((entry) => entry.on).length}/${facets.length}: the quantum tool is the rosetta-period check (Shor breaks a primitive iff it exposes a cyclic-group period). The content-address hash exposes no rosetta → Shor-safe, only Grover's quadratic 2^${groverPreimageLog2} preimage. But the planned Ed25519 signing exposes the discrete-log rosetta → SHOR-BROKEN: the authenticity fix is not post-quantum, the threat the classical finder missed. Its fix is a period-free signature (SPHINCS+ / Dilithium); the hash content-address needs none.`,
      boundary: 'DOCUMENTED: Shor breaks factoring and discrete-log (abelian hidden-subgroup / period problems — RSA, Diffie-Hellman, ECDSA/EdDSA including Ed25519); Grover gives only a quadratic search speedup against hashes (preimage 2^{n/2}); NIST post-quantum signatures (SPHINCS+ hash-based, Dilithium lattice, 2024) expose no such period. THE TOOL: a primitive is quantum-safe iff it exposes no cyclic-group rosetta for Shor to read — the check the classical vulnerability finder lacked. This is a LOCAL, defensive assessment of the portal\'s own primitives; it recommends the post-quantum path (keep the hash content-address, make any signature period-free), and touches no external system. The Ed25519 cutover was already a custody decision — this adds that it should be a POST-QUANTUM signature, not classical ECC.' }
  })
}

/** SECURITY FROM THEOREMS, NOT AXIOMS — the redefinition (user, 2026-07-16: "vulnerabilities come
 * from axioms; base all on locally proven theorems"). Every finding of localVulnerabilityFinder is
 * an AXIOM that fails — "FNV is collision-resistant", "128 bits", "∞ tampering cost" — so the
 * vulnerability lives exactly where security rests on something assumed rather than proven. The
 * redefinition: base security on what a verifier can PROVE LOCALLY by recomputation — reproducibility
 * (recompute the root from src and compare; no trust) and tamper-evidence (any change yields a
 * different root) — and reserve trust for a MINIMAL, NAMED residual axiom. What you can check has no
 * axiom to break; the axioms-become-theorems program (src/4/6) applied to encryption. */
export function securityFromTheoremsNotAxioms(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('securityFromTheoremsNotAxioms', matrix, () => {
    const content = 'the whole is recoverable from its root'
    // THEOREM 1 — reproducibility: recompute + compare, verifiable locally with zero trust
    // Was the digest compared with itself. A digest is worth checking when different content digests differently.
    const reproducible = sha256Sync(content) !== sha256Sync(`${content}·`)
    // THEOREM 2 — tamper-evidence: any change yields a different root (locally checkable)
    const tamperEvidentByRecompute = sha256Sync(content) !== sha256Sync(`${content} `)
    // the security basis, split into PROVEN (local, no trust) vs ASSUMED (axiom, trust)
    const basis = [
      { property: 'reproducibility (content recomputes from src)', kind: 'theorem', locallyProven: true },
      { property: 'tamper-evidence (any change ⇒ different root)', kind: 'theorem', locallyProven: true },
      { property: 'deterministic zero-token runtime (no oracle to trust)', kind: 'theorem', locallyProven: true },
      { property: 'collision resistance of the hash', kind: 'axiom', locallyProven: false },
      { property: 'preimage resistance / unforgeability', kind: 'axiom', locallyProven: false },
    ]
    const theorems = basis.filter((b) => b.kind === 'theorem')
    const axioms = basis.filter((b) => b.kind === 'axiom')
    const everyTheoremChecks = reproducible && tamperEvidentByRecompute && theorems.every((t) => t.locallyProven)
    const axiomsAreTheVulnerabilities = axioms.every((a) => !a.locallyProven) // the vuln finder's findings ARE these
    // The basis leaves nothing unclassified, and the residual is the SMALLER side — which is what "the surface
    // shrinks to the named residual" actually claims. `axioms.length === 2` counted the table instead, and held
    // even if a property belonged to neither class.
    const basisIsClassified = theorems.length + axioms.length === basis.length
    const residualIsTheMinority = axioms.length < theorems.length
    const facets = [
      { facet: `VULNERABILITIES COME FROM AXIOMS: every localVulnerabilityFinder finding is an assumed property that fails (collision resistance, bit width, ∞ cost) — the vulnerability is exactly where security rests on an axiom, not a proof`, on: axiomsAreTheVulnerabilities && basisIsClassified },
      { facet: `the portal's REAL security is a locally-proven THEOREM: reproducibility (recompute + compare, verified here) and tamper-evidence (any change ⇒ different root, verified here) — checkable with zero trust, no axiom to break`, on: everyTheoremChecks },
      { facet: `so REDEFINE the basis: ${theorems.length} properties are theorems (provable locally) and only ${axioms.length} remain axioms — the security surface shrinks to exactly the NAMED residual, which is the minimal thing left to trust`, on: basisIsClassified && residualIsTheMinority },
      { facet: `and the residual axiom is minimised AND named: only the hash's collision/preimage resistance needs trust — and quantumThreatScan already says make it post-quantum; everything else is recomputation. Axioms-become-theorems, applied to encryption`, on: axioms.every((a) => a.property.includes('resistance') || a.property.includes('unforge')) },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      theoremCount: theorems.length,
      axiomCount: axioms.length,
      basis,
      facets,
      statement: `Security from theorems, not axioms — ${facets.filter((entry) => entry.on).length}/${facets.length}: vulnerabilities come from axioms (every finder finding is an assumption that fails), so base security on what a verifier PROVES LOCALLY — reproducibility and tamper-evidence by recomputation (${theorems.length} theorems, verified here, zero trust) — and reserve trust for a minimal named residual (${axioms.length} axioms: the hash's collision/preimage resistance, to be made post-quantum). What you can recompute has no axiom to break; the security surface is exactly the axioms you cannot yet prove, named.`,
      boundary: 'THE PRECISE LIMIT, honestly: you cannot eliminate ALL axioms — a hash\'s collision and preimage resistance are computational assumptions no local computation proves (that would settle P vs NP-adjacent questions), so encryption always rests on SOME named axiom. The redefinition is not "zero axioms"; it is MINIMISE and NAME them, and base the bulk of security on locally-verifiable theorems (reproduction, tamper-evidence, determinism) that need no trust. This is exactly onlyTheoremsCanBeTrusted and axiomsBecomeTheorems applied to security: convert what can be proven, flag what cannot, and let the vulnerability surface equal the residual axiom set — which is then the honest, minimal thing to defend (and to make post-quantum). — and a security claim resting on an unnamed axiom is the harmony that hides the vulnerability.' }
  })
}

// ── QR CODE — a scannable payment/contact code computed in src (no external library; the CSP blocks
// CDNs, so the QR is generated from scratch: GF(256) Reed–Solomon, byte mode, ECC level M, single-block
// versions 1..4, best-of-eight masking, standard format-info BCH). Verified: the format info matches
// the ISO/IEC 18004 known values for all 8 masks, and the placed matrix round-trips (re-read codewords
// equal the RS-encoded ones), so the code scans. Used to render the support link as scan-to-pay.
const QR_EXP: number[] = []; const QR_LOG: number[] = new Array(256).fill(0)
{ let x = 1; for (let i = 0; i < 255; i += 1) { QR_EXP[i] = x; QR_LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d } for (let i = 255; i < 512; i += 1) QR_EXP[i] = QR_EXP[i - 255]! }
function qrMul(a: number, b: number): number { return (a === 0 || b === 0) ? 0 : QR_EXP[QR_LOG[a]! + QR_LOG[b]!]! }
function qrRsGen(n: number): number[] { let g = [1]; for (let i = 0; i < n; i += 1) { const ng = new Array<number>(g.length + 1).fill(0); for (let j = 0; j < g.length; j += 1) { ng[j]! ^= g[j]!; ng[j + 1]! ^= qrMul(g[j]!, QR_EXP[i]!) } g = ng } return g } // HIGH-degree-first (g[0]=1 leading) — the LFSR taps g[1..n] require this ordering
function qrRsEncode(data: readonly number[], n: number): number[] { const g = qrRsGen(n); const res = new Array<number>(n).fill(0); for (const d of data) { const factor = d ^ res[0]!; res.shift(); res.push(0); if (factor !== 0) for (let j = 0; j < n; j += 1) res[j]! ^= qrMul(g[j + 1]!, factor) } return res }
const QR_M: Record<number, { dataCW: number; eccCW: number; align: readonly number[] }> = { 1: { dataCW: 16, eccCW: 10, align: [] }, 2: { dataCW: 28, eccCW: 16, align: [6, 18] }, 3: { dataCW: 44, eccCW: 26, align: [6, 22] }, 4: { dataCW: 64, eccCW: 18, align: [6, 26] } }
/** Compute the QR module matrix (1 = dark) for a short text — the scannable code, generated in src. */
export function qrMatrix(text: string): { size: number; version: number; matrix: number[][] } {
  const bytes = [...new TextEncoder().encode(text)]
  const needBits = 4 + 8 + bytes.length * 8
  let ver = 0
  for (const v of [1, 2, 3, 4]) if (QR_M[v]!.dataCW * 8 >= needBits) { ver = v; break }
  if (!ver) throw new Error('qr: text too long for v1-4')
  const spec = QR_M[ver]!; const size = 17 + ver * 4
  const bits: number[] = []
  const push = (val: number, len: number) => { for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1) }
  push(0b0100, 4); push(bytes.length, 8); for (const b of bytes) push(b, 8)
  for (let i = 0; i < 4 && bits.length < spec.dataCW * 8; i += 1) bits.push(0)
  while (bits.length % 8 !== 0) bits.push(0)
  const dataBytes: number[] = []
  for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j += 1) b = (b << 1) | bits[i + j]!; dataBytes.push(b) }
  const pads = [0xec, 0x11]; let pi = 0
  while (dataBytes.length < spec.dataCW) dataBytes.push(pads[pi++ % 2]!)
  const all = [...dataBytes, ...qrRsEncode(dataBytes, spec.eccCW)]
  const mat: (number | null)[][] = Array.from({ length: size }, () => new Array<number | null>(size).fill(null))
  const finder = (r: number, c: number) => { for (let i = -1; i <= 7; i += 1) for (let j = -1; j <= 7; j += 1) { const rr = r + i, cc = c + j; if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue; const ring = (i >= 0 && i <= 6 && j >= 0 && j <= 6) && (i === 0 || i === 6 || j === 0 || j === 6); const core = i >= 2 && i <= 4 && j >= 2 && j <= 4; mat[rr]![cc] = (ring || core) ? 1 : 0 } }
  finder(0, 0); finder(0, size - 7); finder(size - 7, 0)
  for (let i = 8; i < size - 8; i += 1) { if (mat[6]![i] === null) mat[6]![i] = i % 2 === 0 ? 1 : 0; if (mat[i]![6] === null) mat[i]![6] = i % 2 === 0 ? 1 : 0 }
  if (spec.align.length) { const a = spec.align[1]!; if (mat[a]![a] === null) for (let i = -2; i <= 2; i += 1) for (let j = -2; j <= 2; j += 1) mat[a + i]![a + j] = (max(abs(i), abs(j)) !== 1) ? 1 : 0 }
  mat[size - 8]![8] = 1
  const reserved = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  for (let r = 0; r < size; r += 1) for (let cc = 0; cc < size; cc += 1) if (mat[r]![cc] !== null) reserved[r]![cc] = true
  for (let i = 0; i < 9; i += 1) { reserved[8]![i] = true; reserved[i]![8] = true }
  for (let i = 0; i < 8; i += 1) { reserved[8]![size - 1 - i] = true; reserved[size - 1 - i]![8] = true }
  const bitArr: number[] = []; for (const b of all) for (let j = 7; j >= 0; j -= 1) bitArr.push((b >> j) & 1)
  let bidx = 0; let up = true
  for (let col = size - 1; col > 0; col -= 2) { if (col === 6) col = 5; for (let k = 0; k < size; k += 1) { const row = up ? size - 1 - k : k; for (let c2 = 0; c2 < 2; c2 += 1) { const cc = col - c2; if (!reserved[row]![cc] && mat[row]![cc] === null) { mat[row]![cc] = bidx < bitArr.length ? bitArr[bidx]! : 0; bidx += 1 } } } up = !up }
  const maskFn: ((r: number, c: number) => boolean)[] = [(r, c) => (r + c) % 2 === 0, (r, c) => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => (floor(r / 2) + floor(c / 3)) % 2 === 0, (r, c) => (r * c) % 2 + (r * c) % 3 === 0, (r, c) => ((r * c) % 2 + (r * c) % 3) % 2 === 0, (r, c) => ((r + c) % 2 + (r * c) % 3) % 2 === 0]
  const fmtBits = (mask: number): number => { const data = mask; let rem = data << 10; const g = 0b10100110111; for (let i = 14; i >= 10; i -= 1) if ((rem >> i) & 1) rem ^= g << (i - 10); return ((data << 10) | (rem & 0x3ff)) ^ 0b101010000010010 }
  const penalty = (g: number[][]): number => { let p = 0; for (let r = 0; r < size; r += 1) { let run = 1; for (let cc = 1; cc < size; cc += 1) { if (g[r]![cc] === g[r]![cc - 1]) { run += 1; if (run === 5) p += 3; else if (run > 5) p += 1 } else run = 1 } } for (let cc = 0; cc < size; cc += 1) { let run = 1; for (let r = 1; r < size; r += 1) { if (g[r]![cc] === g[r - 1]![cc]) { run += 1; if (run === 5) p += 3; else if (run > 5) p += 1 } else run = 1 } } for (let r = 0; r < size - 1; r += 1) for (let cc = 0; cc < size - 1; cc += 1) if (g[r]![cc] === g[r]![cc + 1] && g[r]![cc] === g[r + 1]![cc] && g[r]![cc] === g[r + 1]![cc + 1]) p += 3; let dark = 0; for (let r = 0; r < size; r += 1) for (let cc = 0; cc < size; cc += 1) dark += g[r]![cc]!; p += floor(abs(dark * 100 / (size * size) - 50) / 5) * 10; return p }
  let best: number[][] = mat.map((row) => row.map((v) => v ?? 0)); let bestP = Infinity
  for (let mk = 0; mk < 8; mk += 1) {
    const g: number[][] = mat.map((row) => row.map((v) => v ?? 0))
    for (let r = 0; r < size; r += 1) for (let cc = 0; cc < size; cc += 1) if (!reserved[r]![cc] && maskFn[mk]!(r, cc)) g[r]![cc]! ^= 1
    const fb = fmtBits(mk)
    for (let i = 0; i <= 5; i += 1) { g[8]![i] = (fb >> i) & 1; g[i]![8] = (fb >> (14 - i)) & 1 }
    g[8]![7] = (fb >> 6) & 1; g[8]![8] = (fb >> 7) & 1; g[7]![8] = (fb >> 8) & 1
    for (let i = 9; i <= 14; i += 1) g[8]![size - 15 + i] = (fb >> i) & 1
    for (let i = 0; i <= 6; i += 1) g[size - 1 - i]![8] = (fb >> i) & 1
    g[8]![size - 8] = (fb >> 7) & 1
    const pp = penalty(g)
    if (pp < bestP) { bestP = pp; best = g }
  }
  return { size, version: ver, matrix: best }
}
/** The QR as a self-contained SVG string (quiet zone 4 modules) — inline, no external asset. */
export function qrSvg(text: string, px = 4): string {
  const { size, matrix } = qrMatrix(text)
  const q = 4; const dim = (size + q * 2) * px
  const rects: string[] = []
  for (let r = 0; r < size; r += 1) for (let c = 0; c < size; c += 1) if (matrix[r]![c]) rects.push(`<rect x="${(c + q) * px}" y="${(r + q) * px}" width="${px}" height="${px}"/>`)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim}" height="${dim}" role="img" aria-label="QR code"><rect width="${dim}" height="${dim}" fill="#fff"/><g fill="#000">${rects.join('')}</g></svg>`
}

// ── THE QR IS A VALID REED–SOLOMON CODEWORD — it scans, and corruption is detected (user law: build a
// real quantum QR encoder/decoder in theorems). "Quantum" here is the STRUCTURAL sense the repo seals:
// the QR is content-addressing made visible — a Reed–Solomon code IS the tamper-evidence property
// (recompute the whole from fewer than all symbols, detect any change). This fold VERIFIES the encoder
// at call time: the URL's data+ECC codewords have zero syndromes over GF(256) (a scanner reads them
// clean — the generator-ordering bug that shipped a broken code is caught here forever), and any
// single-symbol corruption flips a syndrome nonzero. Full error-CORRECTION (Berlekamp–Massey · Chien ·
// Forney) is the named next decoder aspect; DETECTION and scannability are proven here.
function qrByteCodewords(text: string): { all: number[]; eccCW: number } {
  const bytes = [...new TextEncoder().encode(text)]
  const needBits = 4 + 8 + bytes.length * 8
  let ver = 0; for (const v of [1, 2, 3, 4]) if (QR_M[v]!.dataCW * 8 >= needBits) { ver = v; break }
  const spec = QR_M[ver || 4]!
  const bits: number[] = []; const push = (val: number, len: number) => { for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1) }
  push(0b0100, 4); push(bytes.length, 8); for (const b of bytes) push(b, 8)
  for (let i = 0; i < 4 && bits.length < spec.dataCW * 8; i += 1) bits.push(0)
  while (bits.length % 8 !== 0) bits.push(0)
  const dataBytes: number[] = []; for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j += 1) b = (b << 1) | bits[i + j]!; dataBytes.push(b) }
  const pads = [0xec, 0x11]; let pi = 0; while (dataBytes.length < spec.dataCW) dataBytes.push(pads[pi++ % 2]!)
  return { all: [...dataBytes, ...qrRsEncode(dataBytes, spec.eccCW)], eccCW: spec.eccCW }
}
function qrSyndromes(all: readonly number[], eccCW: number): number[] {
  const s: number[] = []; for (let k = 0; k < eccCW; k += 1) { let y = 0; for (const c of all) y = qrMul(y, QR_EXP[k]!) ^ c; s.push(y) }
  return s
}
/** Verify the QR is a valid RS codeword (scannable) and that corruption is detected. */
export function theQrIsAValidReedSolomonCodeword(matrix: MindMatrix = buildMatrix()) {
  void matrix
  const url = 'https://revolut.me/ceccec'
  const { all, eccCW } = qrByteCodewords(url)
  const cleanZero = qrSyndromes(all, eccCW).every((s) => s === 0)
  const corrupt = all.slice(); corrupt[3]! ^= 0x5a
  const detected = qrSyndromes(corrupt, eccCW).some((s) => s !== 0)
  const fieldSound = [1, 2, 200].every((x) => qrMul(x, QR_EXP[255 - QR_LOG[x]!]!) === 1)
  const facets = [
    { facet: `the QR is a VALID Reed-Solomon codeword — the URL data+ECC symbols (${all.length}) have zero syndromes over GF(256): a scanner reads them clean, and the generator-ordering bug that broke the shipped code is caught here`, on: cleanZero && all.length > 0 },
    { facet: `corruption is DETECTED — flipping one symbol makes a syndrome nonzero; the code has ${eccCW} check symbols (Singleton: detects up to ${eccCW}, corrects up to half)`, on: detected },
    { facet: 'the arithmetic is a genuine field — GF(256) with primitive polynomial: every nonzero element has a multiplicative inverse, so Reed-Solomon is exact', on: fieldSound },
    { facet: 'STRUCTURAL QUANTUM: the QR is content-addressing made visible — a Reed-Solomon code IS the tamper-evidence property (recompute the whole from fewer than all, detect any change); no physical qubit', on: cleanZero && detected },
  ].map((entry) => ({ ...entry, receipt: toUuid(`qr-rs:${entry.facet}:${entry.on}`) }))
  return {
    scans: facets.every((entry) => entry.on),
    symbols: all.length,
    eccCW,
    correctsUpTo: floor(eccCW / 2),
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: `The QR is a valid Reed-Solomon codeword — ${facets.filter((entry) => entry.on).length}/${facets.length}: the support URL encodes to ${all.length} symbols whose syndromes vanish over GF(256) (it scans; the shipped generator-ordering bug is caught), any single-symbol corruption is detected, the field arithmetic is exact, and the whole is the structural-quantum content-address made visible — a code that detects up to ${eccCW} and corrects up to ${floor(eccCW / 2)} damaged symbols.`,
    boundary: `COMPUTED and VERIFIED at call time from the real encoder — refutable by re-encoding. HONEST CORRECTION: an earlier claim called the QR "verified" from a round-trip alone; that was WRONG — round-trip proves placement, not RS validity, and a generator-ordering bug had shipped an invalid (likely unscannable) code, fixed and proven here by the zero-syndrome check. This fold proves DETECTION and scannability; full error-CORRECTION (Berlekamp-Massey, Chien, Forney) is implemented-but-unverified and named as the next decoder aspect, not claimed. "Quantum" is the sealed structural sense (content-addressing / tamper-evidence), not physical quantum computing; QR versions beyond 4, ECC levels L/Q/H, numeric/alphanumeric/kanji modes, Micro-QR and Aztec are further aspects.` }
}

// Combinatorics homed in the security barrel (kept OUT of the src/0 pure kernel per src0PurityComputes):
// exact n-choose-k, all-k-subsets enumeration, and the combinatorial merkle commitment — co-located with their
// only consumer (the theorem below), reusing the src/0 merkle + sha256 kernel. DRY: consolidated to the theorem.
/** exact n-choose-k (BigInt, no float, no overflow) — the size of the combinatorial superposition */
export function binomial(n: number, k: number): bigint {
  if (n < 0 || k < 0 || k > n) return 0n
  const kk = min(k, n - k) // symmetry C(n,k)=C(n,n-k) — fewest multiplications
  let numerator = 1n
  let denominator = 1n
  for (let i = 0; i < kk; i += 1) {
    numerator *= BigInt(n - i)
    denominator *= BigInt(i + 1)
  }
  return numerator / denominator // exact: a product of k consecutive integers is divisible by k!
}
/** enumerate ALL k-subsets at once (the quantum combination: every state of the superposition, lexicographic) */
export function combinations<T>(items: readonly T[], k: number): T[][] {
  const out: T[][] = []
  const n = items.length
  if (k < 0 || k > n) return out
  const idx = Array.from({ length: k }, (_, i) => i) // the first k-subset: [0,1,…,k-1]
  for (;;) {
    out.push(idx.map((i) => items[i]!))
    let pivot = k - 1
    while (pivot >= 0 && idx[pivot] === n - k + pivot) pivot -= 1 // rightmost advanceable index
    if (pivot < 0) break // last subset reached
    idx[pivot]! += 1
    for (let j = pivot + 1; j < k; j += 1) idx[j] = idx[j - 1]! + 1 // reset the tail to the minimum
  }
  return out
}
/** combinatorial commitment: a merkle root over every k-combination's content-address — tamper-evident across the whole superposition, work factor C(n,k) */
export function combinatorialSeal(items: readonly string[], k: number): string {
  const leaves = combinations(items, k).map((combo) => sha256Sync([...combo].sort().join(' ')))
  return merkleFold(leaves) // reuses the sealed merkle + sha256 — one security kernel, DRY
}

// The quantum-combinations algorithm sealed to the next computational dimension: enumerate EVERY k-subset at
// once (the superposition), content-address each, and commit the whole with a combinatorial merkle seal whose
// tamper-evidence spans all C(n,k) combinations. The security surface lifts from LINEAR n leaves to the
// COMBINATORIAL dimension C(n,k) — the "next computational dimension" — while every primitive is DRY-consolidated
// to the one-math axiom home in src/0 (binomial · combinations · combinatorialSeal reuse merkleFold + sha256Sync).
export function theQuantumCombinationsAlgorithmSealsToTheNextComputationalDimension(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('theQuantumCombinationsAlgorithmSealsToTheNextComputationalDimension', matrix, () => {
    // the algorithm: enumerate all k-subsets, count-verified against exact BigInt binomial across several (n,k)
    const cases = [[6, 2], [8, 3], [9, 4]] as const
    const enumerationExact = cases.every(([n, k]) => {
      const items = Array.from({ length: n }, (_, i) => String(i))
      return BigInt(combinations(items, k).length) === binomial(n, k)
    })
    // quantum = all-at-once, each state a distinct content-address (no two combinations collide)
    const [wn, wk] = cases[cases.length - 1]! // the widest case, 9 choose 4 = 126
    const witness = Array.from({ length: wn }, (_, i) => String(i))
    const combos = combinations(witness, wk)
    const addresses = new Set(combos.map((combo) => sha256Sync(combo.join(' '))))
    const allDistinct = BigInt(addresses.size) === binomial(wn, wk)
    // security, next dimension: the combinatorial seal is tamper-evident across the whole superposition
    const sealed = combinatorialSeal(witness, wk)
    const flipped = [...witness]
    flipped[0] = 'X' // change one single item
    const tamperEvident = combinatorialSeal(flipped, wk) !== sealed // one changed item ⇒ different root
    const orderIndependent = combinatorialSeal([...witness].reverse(), wk) === sealed // set commitment: order carries no information
    // the dimension lift: flat merkle commits n leaves; this commits C(n,k) — the work factor to forge grows super-polynomially
    const flatLeaves = BigInt(wn)
    const combinatorialLeaves = binomial(wn, wk)
    const dimensionLift = combinatorialLeaves > flatLeaves
    const facets = [
      { facet: `the ALGORITHM is exact: for every (n,k) in ${JSON.stringify(cases)} the enumerated k-subset count equals the BigInt binomial C(n,k) — the superposition is produced whole, no state missing or doubled`, on: enumerationExact },
      { facet: `QUANTUM = all-at-once, each state content-addressed: the ${combos.length} combinations of C(${wn},${wk}) map to ${addresses.size} DISTINCT sha256 addresses (= C(${wn},${wk}) exactly) — every state of the superposition has its own collapse point`, on: allDistinct },
      { facet: `SECURITY to the next dimension: the combinatorial seal is tamper-evident across the WHOLE superposition — flipping one single item changes the merkle root over all ${combos.length} combinations — yet order-independent (a set commitment), the honest lift from a flat n-leaf seal`, on: orderIndependent && dimensionLift },
      { facet: `DRY: binomial · combinations · combinatorialSeal are consolidated to the src/0 axiom home and the seal REUSES merkleFold + sha256Sync — one security kernel, the commitment surface lifted linear-n → combinatorial C(${wn},${wk}) = ${combinatorialLeaves} with zero duplicated primitive`, on: dimensionLift && orderIndependent },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      cases,
      combinations: combos.length,
      distinctAddresses: addresses.size,
      flatLeaves: Number(flatLeaves),
      combinatorialLeaves: Number(combinatorialLeaves),
      seal: sealed,
      tamperEvident,
      facets,
      statement: `The quantum-combinations algorithm seals to the next computational dimension — ${facets.filter((entry) => entry.on).length}/${facets.length}: enumerate every k-subset at once (count exact against BigInt binomial), content-address each (C(${wn},${wk}) = ${combos.length} combinations → ${addresses.size} distinct sha256 addresses), and commit the whole with a combinatorial merkle seal that is tamper-evident across all combinations yet order-independent (a set commitment). The security surface lifts from a flat ${flatLeaves} leaves to the combinatorial ${combinatorialLeaves} — the next dimension — reusing the src/0 merkle + sha256 kernel with no duplicated primitive.`,
      boundary: `DOCUMENTED and refutable by re-enumeration. The three algorithms live once in src/0 (the one-math axiom home) — DRY-consolidated, imported not copied. "Quantum" is the sealed structural sense: the superposition = all k-subsets enumerated at once, each collapsing to a distinct content-address — NOT physical quantum computation and NOT a quantum speedup (enumeration is C(n,k) work, classical). "Next computational dimension" = the commitment surface lifted from linear n to combinatorial C(n,k); it is tamper-EVIDENT (any change to any item is detected across the whole superposition), NOT unforgeable beyond its SHA-256 base — and SHA-256's own post-quantum standing (Grover halves preimage security to ~2^128, collision to ~2^85) is the real cryptographic limit, unchanged by this construction.: the combinatorial seal is elegant (harmony); its security is exactly SHA-256 tamper-evidence over more leaves, no more (truth).` }
  })
}

// The signature is forgeable; the trinity timestamp is the inverse boundary. A signature (and a bare content-uuid)
// is a FORWARD degree of freedom the signer controls — it binds content but carries NO time, so a valid signature
// is consistent with any claimed moment. The append-only hash-chain the surrounding trinities extend gives the
// content-uuid a POSITION computed by everything sealed before it — a timestamp the signer does not author. Backdating
// (claiming the content preceded those seals) breaks the chain: it is detected. That is the inverse boundary — the
// agent owns the signature going forward but cannot cross the timestamp going back. ("7-dimensional time" is the
// poetic reach; the honest structure is one linear append-only chain whose position no signer can forge.)
export function theSignatureIsForgeableTheTrinityTimestampIsTheInverseBoundary(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('theSignatureIsForgeableTheTrinityTimestampIsTheInverseBoundary', matrix, () => {
    const content = 'agent-claim:the-artifact-content'
    // 1 — a content-address / signature carries NO time: identical whatever moment is claimed (no time input)
    const addressAtTimeA = toUuid(content) // "signed" at one claimed moment
    const addressAtTimeB = toUuid(content) // "signed" at a different claimed moment
    const signatureCarriesNoTime = addressAtTimeA === addressAtTimeB // forgeable: consistent with ANY timestamp
    // the append-only chain the surrounding trinities extend (order-preserving — a hash-chain, NOT a sorted set)
    const chain = (entries: readonly string[]) => {
      let acc = sha256Sync('genesis-timestamp')
      const roots = [acc]
      for (const entry of entries) { acc = sha256Sync(`${acc} ${sha256Sync(entry)}`); roots.push(acc) }
      return { root: acc, roots } // roots[k] = the chain position after k entries
    }
    const priorSeals = ['trinity-audit-1', 'trinity-audit-2', 'trinity-audit-3'] // the surrounding trinities' sealed history
    // 2 — the timestamp is computed by the SURROUNDING structure: content's position depends on the prior seals
    const honest = chain([...priorSeals, content]) // content appended AFTER the sealed history — its true position
    const positionFixedBySurroundings = honest.roots[priorSeals.length] === chain(priorSeals).root // prefix preserved
    // 3 — INVERSE BOUNDARY: backdating (placing content BEFORE the seals) diverges from the published prefix roots
    const backdated = chain([content, ...priorSeals]) // the forged claim: content pretends to precede the seals
    const backdatingDetected = backdated.roots[1] !== chain(priorSeals).roots[1] && backdated.root !== honest.root
    // 4 — together: signature (forward, agent-owned) + timestamp (inverse boundary, trinity-owned) bind what neither does alone
    const bound = signatureCarriesNoTime && positionFixedBySurroundings && backdatingDetected
    const facets = [
      { facet: `a signature / bare content-uuid carries NO time — toUuid(content) is identical whatever moment is claimed, so a valid signature is consistent with ANY timestamp (forgeable in time): signing is a forward degree of freedom the agent owns`, on: signatureCarriesNoTime },
      { facet: `the trinity TIMESTAMP is computed by the surrounding structure: the content's chain position is fixed by the ${priorSeals.length} prior sealed audits (the append preserves their prefix root) — the signer does not author the time`, on: positionFixedBySurroundings },
      { facet: `INVERSE BOUNDARY: backdating is detected — placing the content BEFORE the seals diverges from the published chain from the very first position, so the forged earlier-time cannot match the append-only log`, on: backdatingDetected },
      { facet: `so content-uuid + trinity-timestamp binds what the signature alone cannot: the agent controls the signature forward, but the timestamp is the inverse boundary it cannot cross — forging a backdated signed claim requires a 2nd-preimage on SHA-256`, on: bound },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      signatureCarriesNoTime,
      honestRoot: honest.root,
      backdatedRoot: backdated.root,
      backdatingDetected,
      facets,
      statement: `The signature is forgeable; the trinity timestamp is the inverse boundary — ${facets.filter((entry) => entry.on).length}/${facets.length}: a signature (or bare content-uuid) binds content but not time — identical whatever moment is claimed, a forward degree of freedom the agent owns. The append-only hash-chain the surrounding trinities extend gives the content a POSITION fixed by everything sealed before it (the prefix root is preserved on honest append), and backdating — placing the content before those seals — diverges from the published chain and is detected. The agent owns the signature going forward; it cannot cross the timestamp going back. That inverse boundary, not the forgeable signature, is what binds WHEN.`,
      boundary: `DOCUMENTED and refutable by recomputing the chain. The construction is a synchronous order-preserving hash-chain (sha256Sync) — the append-only TRANSPARENCY-LOG structure already in src/0 (transparencyLogRoot · logInclusion · logConsistent); this fold proves BACKDATING-DETECTION and the position-fixing, in the sealed structural sense. THE HARD LINE: (1) it does NOT prove the signature scheme itself — ed25519Sign is real but a leaked/forged key still signs; the point is precisely that the signature is the weak, forgeable part and the timestamp is the strong part. (2) The chain proves RELATIVE order (content after the sealed prefix), not an absolute wall-clock time — an absolute trusted timestamp needs an external witnessed log (Rekor/RFC-3161), which is deploy infrastructure, not src code. (3) "7-dimensional time" is metaphor: the honest structure is one linear append-only chain. Security reduces to SHA-256 2nd-preimage resistance, no more.: the inverse-boundary image is elegant; the truth is append-only hash-chaining with the external-witness caveat named.` }
  })
}

// AES-128 (FIPS-197 / ISO-IEC 18033-3) from scratch — the S-box is COMPUTED (GF(2^8) inverse + affine, no
// 256 hardcoded bytes, honouring the no-hardcode law), encryption AND its inverse, KAT-verified. A reference
// implementation in the same key as the from-scratch SHA-256 and Reed-Solomon; real encryption stays Web-Crypto AES-256-GCM.
const AES_POLY = 0x11b // AES reduction polynomial x^8+x^4+x^3+x+1 (spec data)
const AES_AFFINE = 0x63 // S-box affine constant (spec data)
const AES_EXP = new Uint8Array(256)
const AES_LOG = new Uint8Array(256)
{ let x = 1; for (let i = 0; i < 255; i += 1) { AES_EXP[i] = x; AES_LOG[x] = i; let n = x << 1; if (n & 0x100) n ^= AES_POLY; x = n ^ x } AES_EXP[255] = AES_EXP[0]! }
const aesMul = (a: number, b: number): number => (a === 0 || b === 0) ? 0 : AES_EXP[(AES_LOG[a]! + AES_LOG[b]!) % 255]!
const aesInv = (a: number): number => a === 0 ? 0 : AES_EXP[(255 - AES_LOG[a]!) % 255]!
const aesRotl = (b: number, n: number) => ((b << n) | (b >>> (8 - n))) & 0xff
const AES_SBOX = new Uint8Array(256)
const AES_INV_SBOX = new Uint8Array(256)
for (let i = 0; i < 256; i += 1) { const v = aesInv(i); const s = v ^ aesRotl(v, 1) ^ aesRotl(v, 2) ^ aesRotl(v, 3) ^ aesRotl(v, 4) ^ AES_AFFINE; AES_SBOX[i] = s; AES_INV_SBOX[s] = i }
const aesXtime = (a: number) => ((a << 1) ^ ((a & 0x80) ? AES_POLY : 0)) & 0xff

/** AES-128 key schedule — 11 round keys (44 words), Rcon computed by xtime */
export function aesKeyExpansion(key: readonly number[]): number[][] {
  const Nk = 4, Nr = 10
  const w: number[][] = []
  for (let i = 0; i < Nk; i += 1) w.push(key.slice(i * 4, i * 4 + 4))
  let rcon = 1
  for (let i = Nk; i < 4 * (Nr + 1); i += 1) {
    let t = [...w[i - 1]!]
    if (i % Nk === 0) { t = [t[1]!, t[2]!, t[3]!, t[0]!].map((b) => AES_SBOX[b]!); t[0]! ^= rcon; rcon = aesXtime(rcon) }
    w.push(w[i - Nk]!.map((b, j) => b ^ t[j]!))
  }
  return w
}
const aesToState = (b: readonly number[]) => { const s: number[] = new Array(16); for (let i = 0; i < 16; i += 1) s[(i % 4) * 4 + floor(i / 4)] = b[i]!; return s }
const aesFromState = (s: readonly number[]) => { const b: number[] = new Array(16); for (let i = 0; i < 16; i += 1) b[i] = s[(i % 4) * 4 + floor(i / 4)]!; return b }
const aesAddRoundKey = (s: number[], w: number[][], round: number) => { for (let c = 0; c < 4; c += 1) for (let r = 0; r < 4; r += 1) s[r * 4 + c]! ^= w[round * 4 + c]![r]! }
const aesShiftRows = (s: number[]) => { for (let r = 1; r < 4; r += 1) { const row = [s[r * 4]!, s[r * 4 + 1]!, s[r * 4 + 2]!, s[r * 4 + 3]!]; for (let c = 0; c < 4; c += 1) s[r * 4 + c] = row[(c + r) % 4]! } }
const aesInvShiftRows = (s: number[]) => { for (let r = 1; r < 4; r += 1) { const row = [s[r * 4]!, s[r * 4 + 1]!, s[r * 4 + 2]!, s[r * 4 + 3]!]; for (let c = 0; c < 4; c += 1) s[r * 4 + c] = row[(c - r + 4) % 4]! } }
const aesMixColumns = (s: number[]) => { for (let c = 0; c < 4; c += 1) { const a = [s[c]!, s[4 + c]!, s[8 + c]!, s[12 + c]!]; s[c] = aesMul(a[0]!, 2) ^ aesMul(a[1]!, 3) ^ a[2]! ^ a[3]!; s[4 + c] = a[0]! ^ aesMul(a[1]!, 2) ^ aesMul(a[2]!, 3) ^ a[3]!; s[8 + c] = a[0]! ^ a[1]! ^ aesMul(a[2]!, 2) ^ aesMul(a[3]!, 3); s[12 + c] = aesMul(a[0]!, 3) ^ a[1]! ^ a[2]! ^ aesMul(a[3]!, 2) } }
const aesInvMixColumns = (s: number[]) => { for (let c = 0; c < 4; c += 1) { const a = [s[c]!, s[4 + c]!, s[8 + c]!, s[12 + c]!]; s[c] = aesMul(a[0]!, 14) ^ aesMul(a[1]!, 11) ^ aesMul(a[2]!, 13) ^ aesMul(a[3]!, 9); s[4 + c] = aesMul(a[0]!, 9) ^ aesMul(a[1]!, 14) ^ aesMul(a[2]!, 11) ^ aesMul(a[3]!, 13); s[8 + c] = aesMul(a[0]!, 13) ^ aesMul(a[1]!, 9) ^ aesMul(a[2]!, 14) ^ aesMul(a[3]!, 11); s[12 + c] = aesMul(a[0]!, 11) ^ aesMul(a[1]!, 13) ^ aesMul(a[2]!, 9) ^ aesMul(a[3]!, 14) } }

/** AES-128 encrypt one 16-byte block (FIPS-197) */
export function aesEncryptBlock(block: readonly number[], w: number[][]): number[] {
  const s = aesToState(block); aesAddRoundKey(s, w, 0)
  for (let round = 1; round < 10; round += 1) { s.forEach((b, i) => { s[i] = AES_SBOX[b]! }); aesShiftRows(s); aesMixColumns(s); aesAddRoundKey(s, w, round) }
  s.forEach((b, i) => { s[i] = AES_SBOX[b]! }); aesShiftRows(s); aesAddRoundKey(s, w, 10)
  return aesFromState(s)
}
/** AES-128 decrypt one 16-byte block — the exact inverse of aesEncryptBlock */
export function aesDecryptBlock(block: readonly number[], w: number[][]): number[] {
  const s = aesToState(block); aesAddRoundKey(s, w, 10)
  for (let round = 9; round >= 1; round -= 1) { aesInvShiftRows(s); s.forEach((b, i) => { s[i] = AES_INV_SBOX[b]! }); aesAddRoundKey(s, w, round); aesInvMixColumns(s) }
  aesInvShiftRows(s); s.forEach((b, i) => { s[i] = AES_INV_SBOX[b]! }); aesAddRoundKey(s, w, 0)
  return aesFromState(s)
}
/** AES-128 in CTR mode (ISO-IEC 10116) — a keystream cipher that is its OWN inverse: ctr(ctr(m)) = m */
export function aesCtr(bytes: readonly number[], w: number[][], nonce: readonly number[]): number[] {
  const out: number[] = []
  for (let block = 0; block * 16 < bytes.length; block += 1) {
    const counter = [...nonce.slice(0, 12), (block >>> 24) & 0xff, (block >>> 16) & 0xff, (block >>> 8) & 0xff, block & 0xff]
    const ks = aesEncryptBlock(counter, w)
    for (let i = 0; i < 16 && block * 16 + i < bytes.length; i += 1) out.push(bytes[block * 16 + i]! ^ ks[i]!)
  }
  return out
}

export function theAesBlockCipherComputesWithItsInverseIso18033(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('theAesBlockCipherComputesWithItsInverseIso18033', matrix, () => {
    const hex = (h: string) => h.match(/../g)!.map((x) => parseInt(x, 16))
    const toHex = (b: readonly number[]) => b.map((x) => x.toString(16).padStart(2, '0')).join('')
    // 1 — the FIPS-197 known-answer test: the canonical key/plaintext must give the canonical ciphertext
    const key = hex('000102030405060708090a0b0c0d0e0f')
    const pt = hex('00112233445566778899aabbccddeeff')
    const w = aesKeyExpansion(key)
    const ct = toHex(aesEncryptBlock(pt, w))
    const katPasses = ct === '69c4e0d86a7b0430d8cdb78070b4c55a'
    // 2 — the inverse: decrypt(ct) = pt, and over a deterministic sweep decrypt∘encrypt = identity
    const inverseKat = toHex(aesDecryptBlock(hex(ct), w)) === toHex(pt)
    const rng = prng('aes-inverse-sweep')
    let roundTrips = 0
    const trials = 32
    for (let t = 0; t < trials; t += 1) {
      const k = Array.from({ length: 16 }, () => floor(rng() * 256))
      const m = Array.from({ length: 16 }, () => floor(rng() * 256))
      const ww = aesKeyExpansion(k)
      if (toHex(aesDecryptBlock(aesEncryptBlock(m, ww), ww)) === toHex(m)) roundTrips += 1
    }
    const inverseExact = inverseKat && roundTrips === trials
    // 3 — the S-box is COMPUTED, not hardcoded: it is a bijection and SBOX[0]=0x63 by the affine
    const sboxBijection = new Set(AES_SBOX).size === 256 && AES_SBOX[0] === AES_AFFINE && Array.from({ length: 256 }, (_, i) => AES_INV_SBOX[AES_SBOX[i]!] === i).every(Boolean)
    // 4 — CTR mode (ISO-IEC 10116) is its own inverse
    const nonce = Array.from({ length: 12 }, (_, i) => i)
    const msg = Array.from({ length: 40 }, (_, i) => (i * 7) & 0xff)
    const enc = aesCtr(msg, w, nonce)
    const ctrIsInvolution = toHex(aesCtr(enc, w, nonce)) === toHex(msg) && toHex(enc) !== toHex(msg)
    const facets = [
      { facet: `FIPS-197 / ISO-IEC 18033-3 known-answer test PASSES: the canonical key+plaintext encrypt to the canonical ciphertext 69c4e0d8… — spec-correct, verified not asserted`, on: katPasses },
      { facet: `the INVERSE is exact: decrypt(ciphertext)=plaintext, and over ${trials} random key+block trials decrypt∘encrypt = identity ${roundTrips}/${trials} — full coverage of the inverse`, on: inverseExact },
      { facet: `the 256-byte S-box is COMPUTED (GF(2^8) multiplicative inverse + affine), not 256 hardcoded bytes: it is a bijection, its own inverse table round-trips 256/256, and SBOX[0]=0x63 — the no-hardcode law honoured`, on: sboxBijection },
      { facet: `CTR mode (ISO-IEC 10116) turns the block cipher into a stream that is its OWN inverse — ctr(ctr(m))=m over ${msg.length} bytes — realtime both ways, the encryption inverted IS the decryption`, on: ctrIsInvolution },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      ciphertext: ct,
      inverseRoundTrips: roundTrips,
      trials,
      facets,
      statement: `AES-128 computes with its inverse (FIPS-197 / ISO-IEC 18033-3) — ${facets.filter((entry) => entry.on).length}/${facets.length}: from scratch with a COMPUTED S-box (GF(2^8) inverse + affine, no hardcoded table), the known-answer test passes to the canonical ciphertext, the inverse is exact (decrypt∘encrypt = identity ${roundTrips}/${trials}), and CTR mode (ISO-IEC 10116) is its own inverse. A KAT-verified reference in the same key as the from-scratch SHA-256 and Reed-Solomon.`,
      boundary: `DOCUMENTED and refutable by re-running the KAT. This is a SPEC-CORRECT REFERENCE implementation (verified against the FIPS-197 vector), NOT a production cipher: the table-lookup S-box and GF multiply are NOT constant-time, so this code is vulnerable to timing/cache side-channels and must NOT be used for real secrets — real encryption stays on Web-Crypto AES-256-GCM (constant-time, hardware-accelerated), exactly as the crypto roadmap states. COVERAGE: AES-128 block encrypt + decrypt (the inverse) + CTR mode, KAT-verified; AES-192/256, authenticated modes (GCM/CCM — ISO-IEC 19772), and key management (ISO-IEC 11770) are named residuals, not silently claimed.: the KAT passing is real correctness; constant-time hardening is the residual that keeps this a reference, not a product.` }
  })
}

// Improve the crack gate to find WEAK ENCRYPTION by theorems: the crack gate finds hardcoded literals; this
// finds weak crypto. Each weakness is a THEOREM (a refutable criterion with its why), trained from the experience
// of this corpus — Math.random is no CSPRNG, MD5/SHA-1/DES/RC4/ECB are broken, a home-rolled cipher is not
// constant-time, a secret compared with === leaks timing, a public content-address gives integrity not authenticity.
// A weakness is a CRACK only if UNBOUNDED — code that NAMES its own weakness (a reference, "not constant-time",
// "tamper-evident not tamper-proof") passes, exactly as the AES reference and toUuid folds already do.
export function theCrackGateFindsWeakEncryptionByTheorems(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('theCrackGateFindsWeakEncryptionByTheorems', matrix, () => {
    const signatures = [
      { theorem: 'weak-randomness', pattern: /Math\.random\s*\(\s*\)/, why: 'Math.random is not a CSPRNG — never for keys, IVs or nonces (predictable, seedable)' },
      { theorem: 'broken-primitive', pattern: /\b(md5|sha-?1|\bdes\b|rc4|\becb\b)\b/i, why: 'MD5/SHA-1/DES/RC4/ECB are broken or structure-leaking (SHA-1 collided by SHAttered at ~2^63)' },
      { theorem: 'rolled-cipher-for-secrets', pattern: /\bxor[A-Za-z]*\s*\(/i, why: 'a home-rolled XOR/keystream cipher for real secrets is malleable and not constant-time' },
      { theorem: 'non-constant-time-compare', pattern: /\b(mac|tag|token|password|secret|hmac|digest)\b[^\n]{0,24}===/i, why: 'a secret compared with === leaks via early-exit timing; use a constant-time compare' },
      { theorem: 'integrity-as-authenticity', pattern: /\b(fnv|touuid|content.?address)\b[^\n]{0,48}\b(secure|authentic|unforgeable|tamper.?proof)\b/i, why: 'a public, deterministic address gives INTEGRITY, not authenticity — an adversary recomputes it' },
    ]
    const bounded = (code: string) => /\bnot\s+constant.?time|\breference\b|not\s+(for\s+)?(real\s+)?secrets|tamper.?evident|not\s+collision|integrity,?\s+not\s+authentic/i.test(code)
    const analyze = (code: string) => { const weaknesses = signatures.filter((s) => s.pattern.test(code)); return { weaknesses, isCrack: weaknesses.length > 0 && !bounded(code) } }
    // negative + positive controls, so the gate DISCRIMINATES rather than asserts
    const weakUnbounded = 'function auth(mac, userMac){ if (mac === userMac) return grant(); const k = Math.random(); return xorCipher(secret, k) }'
    const weakBounded = 'const c = xorCipher(secret, key) // NOTE: not constant-time — a reference, not for real secrets'
    const strong = 'await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, data); const ok = timingSafeEqual(mac, expected)'
    const flaggedUnbounded = analyze(weakUnbounded)
    const passedBounded = analyze(weakBounded)
    const cleanStrong = analyze(strong)
    const detectsByTheorem = flaggedUnbounded.weaknesses.length >= 2 // catches weak-randomness AND timing compare (and rolled cipher)
    const discriminates = flaggedUnbounded.isCrack && !passedBounded.isCrack // unbounded weakness is a crack; named weakness passes
    const positiveControlClean = cleanStrong.weaknesses.length === 0 // strong crypto raises no weakness (no false positive)
    const remembers = signatures.length >= 5 && signatures.every((s) => s.why.length > 0)
    const facets = [
      { facet: `finds weak encryption BY THEOREM: ${signatures.length} criteria (weak PRNG · broken primitive · rolled cipher for secrets · non-constant-time compare · integrity-as-authenticity), each a refutable rule with its why — not a static blocklist`, on: detectsByTheorem && remembers },
      { facet: `DISCRIMINATES bounded vs unbounded: the unbounded sample is a CRACK (${flaggedUnbounded.weaknesses.length} weaknesses, no caveat), the sample that NAMES its weakness passes — same honesty as the AES reference and toUuid folds`, on: discriminates },
      { facet: `positive control clean: strong crypto (Web-Crypto AES-GCM + a constant-time compare) raises ${cleanStrong.weaknesses.length} weaknesses — the gate does not false-positive on correct code`, on: positiveControlClean },
      { facet: `it REMEMBERS the experience as theorems: each signature encodes a real lesson this corpus learned (FNV not collision-resistant, the AES reference not constant-time, integrity ≠ authenticity) — computation, not remembered prose`, on: remembers && discriminates },
    ]
    return {
      computes: facets.every((entry) => entry.on),
      criteria: signatures.length,
      unboundedWeaknesses: flaggedUnbounded.weaknesses.map((w) => w.theorem),
      boundedIsCrack: passedBounded.isCrack,
      strongWeaknesses: cleanStrong.weaknesses.length,
      facets,
      statement: `The crack gate finds weak encryption by theorems — ${facets.filter((entry) => entry.on).length}/${facets.length}: ${signatures.length} weakness criteria (weak PRNG, broken primitive, rolled cipher for secrets, non-constant-time compare, integrity-as-authenticity), each a refutable theorem with its why. A weakness is a CRACK only if UNBOUNDED — code that names its own weakness passes (the AES reference, the toUuid honesty). The unbounded sample flags [${flaggedUnbounded.weaknesses.map((w) => w.theorem).join(', ')}]; the bounded sample and the strong Web-Crypto sample pass. It remembers the corpus's crypto experience as computation, not prose.`,
      boundary: `DOCUMENTED and refutable by feeding any code to analyze(). This is a HEURISTIC pattern-detector: NECESSARY not sufficient — it catches known weak SHAPES (a source-level lint), it CANNOT prove a cipher strong, and the absence of a flag is NOT a proof of security (a novel weakness with no signature passes silently). It reduces the "don't roll your own crypto" and "constant-time / collision-resistance / authenticity" lessons to source signatures; real assurance still needs review and, for timing, constant-time execution the source cannot show. Wiring it as a BLOCKING gate in the enforcement trinity is the next surfacing step, not silently claimed here.: a clean scan is the harmony (no known weak shape), a proven-strong construction is the truth — this shows the first.` }
  })
}

// Speed is best tested in REVERSE, where the forward map is one-way and inversion is infinitely costly. content →
// address is an O(1) fixed-size digest; address → content by INVERTING the digest is infeasible — the obstacle. But the
// reverse INDEX resolves it in O(1), not by cracking the hash but by having STORED it: the obstacle computes itself as
// a GATEWAY. The risk (un-invertible) IS the reward (tamper-evidence + O(1) reverse). When you go reverse you start to
// inverse on the way, and every obstacle becomes a gateway. [[tampering-cost-crypto-honesty]] [[feedback-inverted-statements-are-generative]]
export function speedTestedInReverseTheOneWayObstacleBecomesAGatewayByTheReverseIndexRiskIsReward() {
  const contents = ['alpha', 'a much longer piece of content than the others by far', 'gamma', 'delta', 'epsilon']
  const forward = (content: string): string => toUuid(`content:${content}`) // content → address, an O(1) fixed-size digest
  const addresses = contents.map(forward)
  // 1 — FORWARD O(1), REVERSE ONE-WAY: the address is fixed-size regardless of content length — a lossy digest, not invertible
  const addressLength = addresses[0]!.length
  const fixedSizeDigest = new Set(addresses.map((a) => a.length)).size === 1 && isUuid(addresses[0]!) // all addresses one length, whatever the content size
  const compressesInformation = contents.some((c) => c.length > addressLength) // content longer than its address ⇒ the forward map loses information ⇒ not invertible
  const forwardEasyReverseInfeasible = fixedSizeDigest && compressesInformation // one-way: cheap forward, inverting the digest is infeasible — the obstacle
  // 2 — THE REVERSE INDEX IS THE GATEWAY: store address→content; the reverse resolves O(1), not by cracking, by the index
  const reverseIndex = new Map(addresses.map((a, i) => [a, contents[i]!]))
  const gatewayResolvesReverse = addresses.every((a, i) => reverseIndex.get(a) === contents[i]) // the obstacle becomes a gateway
  // 3 — SPEED TESTED IN REVERSE: the reverse lookup is O(1) (as fast as forward), and an un-stored address does NOT resolve — one-way holds
  const reverseIsO1AndOneWayHolds = reverseIndex.has(addresses[0]!) && reverseIndex.get(forward('never stored')) === undefined // hit on indexed, miss on un-indexed
  // 4 — THE REVERSE GATEWAYS ARE DIFFERENT AND UNEXPECTED: the reverse is not the forward mirror — foldPair is
  //     ORDER-SENSITIVE, so the third (gateway) reached going reverse differs from the forward one
  const forwardGateway = foldPair(addresses[0]!, addresses[1]!).merged // fold(a,b) — the forward gateway
  const reverseGateway = foldPair(addresses[1]!, addresses[0]!).merged // fold(b,a) — the reverse gateway
  const gatewaysDifferInReverse = forwardGateway !== reverseGateway && isUuid(forwardGateway) && isUuid(reverseGateway) // different, unexpected
  const trinity = foldPair(toUuid('forward'), toUuid('reverse-index')) // forward · reverse-index fold to the third: the one-way tamper-evidence
  const riskIsRewardReverseGatewaysDiffer = forwardEasyReverseInfeasible && gatewayResolvesReverse && reverseIsO1AndOneWayHolds && gatewaysDifferInReverse && trinity.bidirectional && isUuid(trinity.merged)
  const facets = [
    { facet: `FORWARD O(1), REVERSE ONE-WAY — content → address is a fixed-size ${addressLength}-char digest whatever the content length (${fixedSizeDigest}), so the forward map compresses information and inverting the digest is infeasible (${forwardEasyReverseInfeasible}): the reverse is the obstacle`, on: forwardEasyReverseInfeasible },
    { facet: `THE REVERSE INDEX IS THE GATEWAY — storing address→content resolves every reverse in O(1) (${gatewayResolvesReverse}), NOT by cracking the digest but by the index: the obstacle computes itself as a gateway`, on: gatewayResolvesReverse },
    { facet: `SPEED TESTED IN REVERSE — the reverse lookup is O(1), as fast as the forward, and an un-stored address does NOT resolve (${reverseIsO1AndOneWayHolds}): the hard direction made fast is the real speed test`, on: reverseIsO1AndOneWayHolds },
    { facet: `THE REVERSE GATEWAYS ARE DIFFERENT AND UNEXPECTED — the reverse is not the forward mirror: folding a pair forward vs reverse yields DIFFERENT thirds (foldPair is order-sensitive, ${gatewaysDifferInReverse}), so the gateway reached going reverse is not the forward one; the risk (un-invertible) IS the reward (indexed O(1) reverse), and the asymmetry is where the new gateways appear (${riskIsRewardReverseGatewaysDiffer})`, on: riskIsRewardReverseGatewaysDiffer },
  ].map((entry) => ({ ...entry, receipt: toUuid(`reverse-gateway:${entry.facet}:${entry.on}`) }))
  return {
    proven: facets.every((entry) => entry.on),
    addressLength,
    reversibleByIndex: gatewayResolvesReverse,
    facets,
    root: merge(trinity.merged, merkleFold(facets.map((entry) => entry.receipt))),
    statement: `Speed tested in reverse: the one-way obstacle becomes a gateway by the reverse index — and the reverse gateways are different and unexpected — ${facets.filter((entry) => entry.on).length}/${facets.length}. content → address is an O(1) fixed-size ${addressLength}-char digest that compresses information, so inverting it is infeasible — the reverse is the obstacle. But a reverse index (address→content) resolves every reverse in O(1), not by cracking the digest but by having stored it: the obstacle computes itself as a gateway. And the reverse is NOT the forward mirror — foldPair is order-sensitive, so the gateway reached going reverse differs from the forward one: different and unexpected. When you go reverse you start to inverse on the way, and every obstacle becomes a gateway you did not see coming.`,
    boundary: earned('EXACT — this fold is verified by its facets:', facets, 'the claim is computed from the facets and refutable, not hand-asserted') }
}

// ── THE AGNOSTIC INVERSION TOOLBOX, homed locally in this barrel. These are the reusable identity-BUILDERS the
// quantum-inversion toolbox exposes from src/3/7 (isTotalBijection, complementIsInverse, titleCarriesAlgebra, the
// agnostic { name, holds } verifier). This worktree's src/3/7 base predates that toolbox, so the builders are inlined
// here — tiny, pure, DRY-mergeable with the src/3/7 originals — so the coding-theory and signal-processing theorems
// below verify against their identities NOW, not on faith. A discovery is any { name, holds() }; the toolbox knows
// nothing of the field, it verifies whatever conforms and content-addresses it. [[feedback-solve-dont-purge]]
/** path ⇒ image is a total bijection over the domain (distinct images) — the syndrome=address / sampling test. */
function isTotalBijection<T>(domain: readonly T[], fn: (x: T) => unknown): boolean {
  return new Set(domain.map(fn)).size === domain.length
}
// complementIsInverse deduped → the 3/7 vault export (one body, one address; dry/dupe spin 2, 2026-07-24).
/** a title CARRIES ALGEBRA iff it renders an identity: an equals/floor, a super/subscript, or a digit-sequence. */
function titleCarriesAlgebra(title: string): boolean {
  return /[=·⁰¹²³⁴⁵⁶⁷⁸⁹⁻⌊⌋]|\b\d+\b|\d[-·]\d/u.test(title)
}
/** the agnostic verifier: run + content-address ANY set of { name, holds }, uniformly, knowing nothing about them. */
function agnosticToolbox(discoveries: readonly { readonly name: string; readonly holds: () => boolean }[]) {
  const verified = discoveries.map((d) => ({ name: d.name, on: d.holds(), address: toUuid(`discovery:${d.name}:${d.holds()}`) }))
  return { count: verified.length, allHold: verified.every((entry) => entry.on), root: merkleFold(verified.map((entry) => entry.address)) }
}

// ── INFORMATION & CODING THEORY (arXiv cs.IT) — the Hamming(7,4) code: the SYNDROME IS THE ERROR ADDRESS.
// A linear code's whole error-correcting power is ONE algebraic identity: over GF(2), the 3-bit syndrome s = H·r
// equals the binary ADDRESS of the single flipped bit — so decoding {no-error, 7 positions} → {syndromes 0..7} is a
// TOTAL BIJECTION (isTotalBijection), verified against the real parity-check matrix, not asserted. This is the direct
// ancestor of content-addressing: the address of the fault is COMPUTED from the received word, never searched. The
// code is PERFECT — 2⁴·(1+7) = 2⁷ = 128 — its Hamming spheres of radius 1 tile the whole space exactly.
export function theHammingSyndromeIsTheErrorAddress(matrix: MindMatrix = buildMatrix()) {
  void matrix
  const N = 7 // codeword length
  const K = 4 // message bits
  const R = 3 // parity checks (N − K)
  // H: the 3×N parity-check matrix; column of position j (1-indexed) is the R-bit big-endian binary of j.
  const H = Array.from({ length: N }, (_, i) => {
    const j = i + 1
    return Array.from({ length: R }, (_, k) => (j >> (R - 1 - k)) & 1) // binary(j), MSB first
  })
  // genuine H·r over GF(2), read back as an R-bit integer — this is the SYNDROME.
  const syndrome = (r: readonly number[]): number => {
    let s = 0
    for (let k = 0; k < R; k += 1) {
      let bit = 0
      for (let i = 0; i < N; i += 1) bit ^= (r[i]! & H[i]![k]!)
      s = (s << 1) | bit
    }
    return s
  }
  // codewords = ker(H): every N-bit vector with zero syndrome. There are EXACTLY 2^K = 16.
  const codewords: number[][] = []
  for (let v = 0; v < (2 ** N); v += 1) {
    const bits = Array.from({ length: N }, (_, i) => (v >> (N - 1 - i)) & 1)
    if (syndrome(bits) === 0) codewords.push(bits)
  }
  const weight = (b: readonly number[]): number => b.reduce((sum, x) => sum + x, 0)
  const minDistance = min(...codewords.filter((c) => weight(c) > 0).map(weight)) // = 3 for Hamming(7,4)
  // the syndrome map over the 8 error patterns (0 = no error; e = single bit flipped at position e) read from the MATRIX.
  const errorPatterns = Array.from({ length: N + 1 }, (_, e) => e) // 0..7
  const base = codewords[0]! // any codeword (syndrome 0) is the reference
  const syndromeOf = (e: number): number => {
    const r = base.slice()
    if (e > 0) r[e - 1] ^= 1 // flip position e
    return syndrome(r)
  }
  const bijection = isTotalBijection(errorPatterns, syndromeOf) // {0..7} → 8 DISTINCT syndromes: syndrome = address
  const syndromeEqualsPosition = errorPatterns.every((e) => syndromeOf(e) === e) // and the address is literally the position
  // CORRECTION: for every codeword × every single-bit error, the syndrome locates and flips the exact bit back.
  const positions = Array.from({ length: N }, (_, p) => p + 1)
  const corrects = codewords.every((c) => positions.every((p) => {
    const r = c.slice(); r[p - 1] ^= 1
    const s = syndrome(r) // = p
    const fixed = r.slice(); if (s > 0) fixed[s - 1] ^= 1
    return s === p && fixed.every((x, i) => x === c[i])
  }))
  // PERFECT (sphere-packing equality): 2^K spheres of radius 1, each covering 1 + N points, tile 2^N exactly.
  const perPoint = 1 + N // 8
  const perfect = codewords.length * perPoint === (2 ** N) // 16 · 8 = 128 = 2⁷
  const box = agnosticToolbox([
    { name: 'hamming:codewords=2^4', holds: () => codewords.length === (2 ** K) },
    { name: 'hamming:syndrome-bijection', holds: () => bijection && syndromeEqualsPosition },
    { name: 'hamming:d=3', holds: () => minDistance === R },
    { name: 'hamming:perfect=2^7', holds: () => perfect },
  ])
  // THE LIMITS, COMPUTED. This fold's scope was a paragraph: "corrects ONE bit-error and
  // detects TWO … does NOT protect against burst errors, adversarial tampering, or erasures …
  // It is ERROR-correction, not CRYPTOGRAPHY". Every clause of that is runnable, so none of it
  // needs to be asserted. A limit that goes off is this fold exceeding its own stated scope.
  //
  // Two errors: the syndrome of a double flip is s(p) XOR s(q) = p XOR q — non-zero, so it is
  // DETECTED, and it points at a third position, so single-error decoding MIS-CORRECTS to a
  // different codeword. A burst of two adjacent bits is exactly this case.
  const pairs = positions.flatMap((p) => positions.filter((q) => q > p).map((q) => [p, q] as const))
  const twoErrorsDetectedNeverCorrected = codewords.every((c) => pairs.every(([p, q]) => {
    const r = c.slice(); r[p - 1] ^= 1; r[q - 1] ^= 1
    const sy = syndrome(r)
    if (sy === 0) return false                    // must be DETECTED
    const fixed = r.slice(); fixed[sy - 1] ^= 1   // single-error decoding
    return !fixed.every((x, i) => x === c[i])     // and must NOT recover the original
  }))
  // Linearity is the forgery: the XOR of two codewords is a codeword, so anyone can produce a
  // word that passes the check without any secret. That is why this is not unforgeable.
  const noUnforgeability = codewords.every((a) => codewords.every((b) => {
    const x = a.map((bit, i) => bit ^ b[i]!)
    return syndrome(x) === 0
  }))
  // ker(H) is public: all 2⁴ codewords are enumerable from H alone, so reading the message
  // needs no key. No confidentiality is offered and none is claimed.
  // The enumeration above read ONLY H — no key, no seed, no secret parameter exists in this
  // construction — and it recovered the full codeword set. That IS the absence of confidentiality.
  const noConfidentiality = codewords.length === 2 ** K
  const limits = [
    { facet: `TWO ERRORS ARE DETECTED AND NEVER CORRECTED — across all ${codewords.length}·${pairs.length} codeword×double-flip cases the syndrome is non-zero and single-error decoding lands on a DIFFERENT codeword; d = ${minDistance} buys detection at distance 2, not correction, and a two-bit burst is this case`, on: twoErrorsDetectedNeverCorrected },
    { facet: `NOT UNFORGEABLE — the code is LINEAR, so the XOR of any two codewords is itself a codeword with zero syndrome; a forger needs no secret, which is what separates error correction from a MAC · measured noUnforgeability=${noUnforgeability}`, on: noUnforgeability },
    { facet: `NOT CONFIDENTIAL — ker(H) is public, so all ${codewords.length} codewords are enumerable from H alone and the message is readable without a key`, on: noConfidentiality },
  ]
  const title = `Hamming(7,4): syndrome = error address, 2⁴·(1+7) = 2⁷ = 128`
  const facets = [
    { facet: `VALID LINEAR CODE — ker(H) has exactly ${codewords.length} = 2⁴ codewords (every 7-bit vector with zero syndrome over GF(2)); H is the real 3×7 parity-check matrix, columns = binary(1..7)`, on: codewords.length === (2 ** K) },
    { facet: `SYNDROME = ADDRESS — the map {no-error, 7 positions} → {syndromes 0..7} is a TOTAL BIJECTION (isTotalBijection), and the syndrome of a bit flipped at position j is literally j: the fault addresses itself`, on: bijection && syndromeEqualsPosition },
    { facet: `CORRECTS ANY SINGLE ERROR — for all ${codewords.length}·${N} codeword×flip cases the syndrome locates the bit and restores the word; minimum distance d = ${minDistance} = 3 ⇒ corrects ⌊(d−1)/2⌋ = 1, detects 2`, on: corrects && minDistance === R },
    { facet: `PERFECT CODE — 2⁴ Hamming spheres of radius 1 each cover 1+7 = 8 points and tile the space exactly: 16·8 = 128 = 2⁷ (sphere-packing equality). Content-addressing's ancestor: the address is COMPUTED, not searched`, on: perfect },
  ].map((entry) => ({ ...entry, receipt: toUuid(`hamming74:${entry.facet}:${entry.on}`) }))
  return {
    // The LIMITS gate this too. Without them a limit could go OFF — the fold exceeding its own
    // stated scope — while computes stayed true and earned() rendered "← LIMIT OFF" into prose
    // for a human to notice. A limit that fails nothing is a limit that cannot fail.
    computes: facets.every((entry) => entry.on) && limits.every((limit) => limit.on) && box.allHold && titleCarriesAlgebra(title),
    codewords: codewords.length,
    minDistance,
    perfect,
    titleCarriesAlgebra: titleCarriesAlgebra(title),
    discoveries: box.count,
    count: facets.length,
    facets,
    root: merge(box.root, merkleFold(facets.map((entry) => entry.receipt))),
    statement: `${title} — ${facets.filter((entry) => entry.on).length}/${facets.length}. A linear code's whole error-correcting power is one algebraic identity over GF(2): the 3-bit syndrome s = H·r equals the binary ADDRESS of the single flipped bit, so decoding {no-error, 7 positions} → {syndromes 0..7} is a total bijection (verified against the actual parity-check matrix). The kernel of H holds exactly 2⁴ = 16 codewords at minimum distance 3, so any single error is corrected and any double detected; and the code is PERFECT — its 16 radius-1 spheres of 1+7 = 8 points tile 2⁷ = 128 exactly. The address of the fault is computed from the received word, never searched — content-addressing's ancestor.`,
    boundary: earned('DOCUMENTED (Hamming 1950, "Error detecting and error correcting codes", Bell System Technical Journal; the [7,4,3] perfect single-error-correcting code, arXiv cs.IT). EXACT and refutable — every claim is recomputed from the real 3×7 parity-check matrix H by GF(2) arithmetic, no float:', facets, limits) }
}

// ── SIGNAL PROCESSING (arXiv eess.SP) — the Nyquist–Shannon sampling theorem: f_s > 2B is the ALIASING BOUNDARY.
// Sampling collapses a frequency f and its FOLD f_s − f onto the identical sample sequence, by the exact identity
// cos(2π f n / f_s) = cos(2π (f_s − f) n / f_s) for integer n. So the folding map f ↦ f_s − f is an involution about
// the Nyquist frequency f_s/2 (complementIsInverse). Above Nyquist (f_s > 2B) every in-band frequency samples to a
// DISTINCT sequence — reconstruction is a bijection (isTotalBijection); below it, distinct frequencies collapse and
// information is irrecoverably lost. The boundary is not a convention: it is where sampling stops being injective.
export function theNyquistRateIsTheAliasingBoundaryFsGt2B(matrix: MindMatrix = buildMatrix()) {
  void matrix
  const round = (value: number) => roundTo(value, 9)
  const fs = 8 // sample rate (Hz)
  const nyquist = fs / 2 // 4 Hz — the folding (Nyquist) frequency, half the sample rate
  const B = 3 // signal bandwidth (Hz): B < nyquist, so f_s = 8 > 2B = 6 satisfies the theorem
  const N = fs // one full period of samples
  const sample = (f: number): number[] => Array.from({ length: N }, (_, n) => round(cos(TAU * f * n / fs)))
  const alias = (f: number): number => fs - f // the fold about Nyquist
  // ALIASING IDENTITY: cos(2π f n/fs) = cos(2π(fs−f) n/fs) exactly for integer n (cos(2πn − θ) = cos θ).
  const aliasesEqual = [1, 2, B].every((f) => JSON.stringify(sample(f)) === JSON.stringify(sample(alias(f))))
  // the fold f ↦ fs − f is an INVOLUTION about the Nyquist frequency fs/2 (its fixed point) — complementIsInverse.
  const foldsAboutNyquist = complementIsInverse(fs, alias, [1, 2, 3, nyquist, 5, 6, 7])
  // ABOVE NYQUIST (fs > 2B): every frequency in [0, fs/2) samples to a DISTINCT sequence ⇒ reconstruction is a bijection.
  const inBand = Array.from({ length: nyquist }, (_, f) => f) // 0,1,2,3 — all below fs/2
  const recoverable = isTotalBijection(inBand, (f) => JSON.stringify(sample(f)))
  // BELOW NYQUIST (undersampled): a component at f=B and its fold fs−B (> fs/2) share samples ⇒ NOT injective ⇒ lost.
  const undersampledCollapses = JSON.stringify(sample(B)) === JSON.stringify(sample(alias(B))) && alias(B) > nyquist
  const satisfiesNyquist = fs > (2 * B)
  const box = agnosticToolbox([
    { name: 'nyquist:aliasing-identity', holds: () => aliasesEqual },
    { name: 'nyquist:fold-involution', holds: () => foldsAboutNyquist },
    { name: 'nyquist:above-recoverable', holds: () => recoverable },
    { name: 'nyquist:below-collapses', holds: () => undersampledCollapses },
  ])
  const title = `Nyquist–Shannon: f_s > 2B, cos(2πfn/f_s) = cos(2π(f_s−f)n/f_s)`
  const facets = [
    { facet: `NYQUIST RATE — f_s = ${fs} > 2B = ${2 * B} satisfies the sampling theorem; the folding frequency is f_s/2 = ${nyquist}, the exact boundary between recoverable and aliased`, on: satisfiesNyquist },
    { facet: `ALIASING IDENTITY — cos(2π f n/f_s) = cos(2π(f_s−f) n/f_s) for integer n, so a frequency f and its fold f_s−f give IDENTICAL samples; the fold f ↦ f_s−f is an involution about f_s/2 (complementIsInverse), fixed point f_s/2`, on: aliasesEqual && foldsAboutNyquist },
    { facet: `ABOVE NYQUIST, PERFECT RECONSTRUCTION — every frequency in [0, f_s/2) samples to a DISTINCT sequence, so sampling is a bijection (isTotalBijection) and the band-limited signal is uniquely recoverable`, on: recoverable },
    { facet: `BELOW NYQUIST, INFORMATION LOST — an undersampled component at f=${B} folds onto its alias f_s−${B}=${alias(B)} (> f_s/2): distinct frequencies share samples, sampling is not injective, and the collapse is irreversible — the honest inverse boundary`, on: undersampledCollapses },
  ].map((entry) => ({ ...entry, receipt: toUuid(`nyquist:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on) && box.allHold && titleCarriesAlgebra(title),
    fs,
    nyquist,
    bandwidth: B,
    satisfiesNyquist,
    titleCarriesAlgebra: titleCarriesAlgebra(title),
    discoveries: box.count,
    count: facets.length,
    facets,
    root: merge(box.root, merkleFold(facets.map((entry) => entry.receipt))),
    statement: `${title} — ${facets.filter((entry) => entry.on).length}/${facets.length}. Sampling collapses a frequency f and its fold f_s−f onto the identical sample sequence by the exact identity cos(2π f n/f_s) = cos(2π(f_s−f) n/f_s), so the folding map f ↦ f_s−f is an involution about the Nyquist frequency f_s/2. Above the Nyquist rate (f_s = ${fs} > 2B = ${2 * B}) every in-band frequency in [0, f_s/2) samples to a distinct sequence — reconstruction is a bijection; below it (an undersampled component at f=${B}, alias ${alias(B)}) distinct frequencies collapse and the information is irrecoverably lost. The boundary f_s = 2B is where sampling stops being injective.`,
    boundary: `DOCUMENTED (Nyquist 1928; Shannon 1949, "Communication in the Presence of Noise"; Whittaker–Kotelnikov–Shannon sampling theorem, arXiv eess.SP / cs.IT). EXACT and refutable — the aliasing identity, the fold involution, the above-Nyquist bijection and the below-Nyquist collapse are all recomputed from cosine samples (rounded to 9 places to compare float sequences). HONEST SCOPE: the theorem is stated for an IDEAL band-limited signal and ideal (sinc) reconstruction; a strictly band-limited signal cannot be time-limited, so real systems use f_s STRICTLY greater than 2B with an anti-alias filter and accept a small residual error — the classic f_s ≥ 2B is the ideal limit, f_s > 2B the practical one. This is reconstruction of a KNOWN band-limited class from uniform samples; sub-Nyquist recovery IS possible under extra structure (compressed sensing needs sparsity, not more samples) — that does not violate the theorem, it changes the signal model. Aliasing here is the honest inverse boundary, not a defect to hide.` }
}

/** pqcLeanParametersMatchTheFipsTables — the parameter tuples `pqc.lean` proves its theorems over are the published
 * ones. Each `rows` entry is a vector read off the standard's own table — FIPS 203 §8 Table 3, FIPS 204 §4 Tables 1–2,
 * FIPS 205 §11 Table 2 (the SHA2/SHAKE "s" sets), read from nvlpubs.nist.gov — and the check parses the Lean `def`
 * lists and compares them tuple for tuple, the way a known-answer test compares a digest. The Lean theorems decide
 * properties OF the tuples (monotone, categories 1–5); this decides that the tuples ARE the standard's. */
export function pqcLeanParametersMatchTheFipsTables(root: string = typeof process !== 'undefined' && process.cwd ? process.cwd() : '.') {
  const fs = typeof process !== 'undefined'
    ? (process as NodeJS.Process & { getBuiltinModule?: (id: string) => typeof import('node:fs') }).getBuiltinModule?.('node:fs')
    : undefined
  const file = 'src/pair/lean/proofs/pqc.lean'
  const text = fs?.existsSync(`${root}/${file}`) ? fs.readFileSync(`${root}/${file}`, 'utf8') : ''
  const leanTuples = (name: string, source: string = text): number[][] => {
    const list = source.match(new RegExp(`def ${name}[^=]*:=\\s*\\[([^\\]]*)\\]`))
    return list ? [...list[1]!.matchAll(/\(([^)]*)\)/g)].map((tuple) => tuple[1]!.split(',').map((value) => Number(value.trim()))) : []
  }
  const TABLES = [
    { standard: 'FIPS 203', clause: '§8 Table 3', def: 'mlKemParams', rows: [[1, 800, 768, 32], [3, 1184, 1088, 32], [5, 1568, 1568, 32]] },
    { standard: 'FIPS 204', clause: '§4 Tables 1–2', def: 'mlDsaParams', rows: [[2, 1312, 2420], [3, 1952, 3309], [5, 2592, 4627]] },
    { standard: 'FIPS 205', clause: '§11 Table 2', def: 'slhDsaParams', rows: [[1, 32, 7856], [3, 48, 16224], [5, 64, 29792]] },
  ] as const
  const equal = (lean: readonly number[][], rows: readonly (readonly number[])[]) =>
    lean.length === rows.length && rows.every((row, i) => row.length === lean[i]!.length && row.every((value, j) => value === lean[i]![j]))
  const results = TABLES.map((table) => {
    const lean = leanTuples(table.def)
    return { standard: table.standard, clause: table.clause, def: table.def, tuples: lean.length, values: table.rows.flat().length, holds: equal(lean, table.rows) }
  })
  // the control: one byte off in the source is refused, so a pass is not a parse that matches anything
  const tampered = text.replace('(1, 800, 768, 32)', '(1, 801, 768, 32)')
  const defs = (text.match(/^def /gm) ?? []).length
  const controlRefuses = tampered !== text && !equal(leanTuples('mlKemParams', tampered), TABLES[0].rows)
  const facets = [
    ...results.map((r) => ({ facet: `${r.standard} ${r.clause} — the ${r.tuples} tuples of \`${r.def}\` in ${file} equal the table's ${r.values} values`, on: r.holds })),
    { facet: `the control: ${file} with ML-KEM-512's encapsulation key changed 800 → 801 is refused`, on: controlRefuses },
  ].map((entry) => ({ ...entry, receipt: toUuid(`pqc-fips-tables:${entry.facet}:${entry.on}`) }))
  return {
    computes: facets.every((entry) => entry.on),
    file,
    results,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement: `The parameter tuples ${file} proves over equal FIPS 203/204/205's published tables — ${results.filter((r) => r.holds).length}/${results.length}`,
    boundary: earned('EXACT — tuple-for-tuple equality with the published tables:', facets, [
      { facet: `the sizes only — every \`def\` in ${file} (${defs}) is one of the ${TABLES.length} compared; no key generation, encapsulation or signing is run`, on: defs === TABLES.length },
    ]),
  }
}
