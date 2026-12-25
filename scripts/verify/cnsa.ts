/**
 * CNSA 2.0 IS NSA'S, AND THIS GATE READS NSA'S OWN TABLE.
 *
 * Three sides are read and compared, and no list of algorithms is typed here.
 *
 *  1. THE STANDARD — NSA's published table, pinned at .vitepress/data/cnsa-2.0.txt and read as a table: every line of
 *     four cells under the heading above it, from the CNSA 2.0 and Quantum Computing FAQ (U/OO/194427-22, PP-24-4014,
 *     December 2024 Ver. 2.1) and the advisory announcing the suite (PP-22-1338, SEP 2022 Ver. 1.0). A row names its
 *     algorithm in capitals, states its parameters, and stands under General Purpose Algorithms or under Algorithms
 *     Allowed in Specific Applications. The file is the standard: with it absent the gate says so and stays red.
 *  2. THE SUITE THE TREE APPROVES — Nist.cnsa2ApprovedAlgorithms, read from its Lean source, and the doors qpu serves
 *     for it, read from the crypto tool's own schema. An approved algorithm NSA does not state is not CNSA 2.0
 *     (unpublished); one qpu does not serve is owed; one with no door at all is named too.
 *  3. THE SUITE THE TREE USES — every primitive this tree's own sources call, found by the call and judged by the
 *     row whose name begins it: sha256 is SHA at 256, which "Use SHA-384 or SHA-512" does not admit, while
 *     aes-256-gcm is AES at 256, which "Use 256-bit keys" does. A call under no row is unapproved and a call under a
 *     restricted row is named as that. A suite nobody computes with is a claim, not a compliance.
 *
 * Every disagreement is named with its subject — an algorithm, or a call with its file and line — and owed is red:
 * there is no exception list. The verdict is written to .vitepress/receipts/cnsa.json, and where a suite member is
 * missing it names the next call at qpu; a call of our own names none, being ours to change.
 */
import strict from 'node:assert/strict'

/**
 * THE SPEC COUNTS ITSELF. The line that reports the spec's size used to carry a number typed by hand, and on
 * 2026-12-25 it read 40 where the file held 42 cases — it had been wrong since whoever last added one forgot to
 * raise it, and nothing could notice, because a literal cannot disagree with anything. A count that is not measured
 * is a claim about the work rather than the work, which is the fault this whole gate exists to refuse. So every
 * assertion passes through here and is counted as it is made, and the report says what ran.
 */
let cases = 0
const assert = new Proxy(strict, {
  apply: (target, self, args: unknown[]) => { cases += 1; return Reflect.apply(target as never, self, args) },
  get: (target, key, receiver) => {
    const value = Reflect.get(target, key, receiver)
    return typeof value !== 'function' ? value : (...args: unknown[]) => { cases += 1; return (value as (...a: unknown[]) => unknown)(...args) }
  },
}) as typeof strict
import { type Dirent, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { toUuid } from '../../src/0/index.ts'
import { normaliseStatement, statementUuid } from './statements.ts'

/**
 * THE AUTHORITY IS psg.bg, AND IT NAMES ITS OWN DOORS (owner, 2026-12-25: "this is done via psg.bg not qpu.psg.bg").
 *
 * Measured on 2026-12-25. psg.bg/.well-known/mcp.json declares endpoint https://psg.bg/api/mcp and, under
 * mountedConnectors, that it mounts com.uuidna/qpu from https://qpu.uuidna.com/api/mcp at /api/mcp over a Cloudflare
 * service binding, providing tools/*. Its own MCP endpoints answer 401 to a call with no bearer —
 * {"blocked":true,"cnsaProfile":"CNSA-2.0","context":"mcp-gateway"} — and a gate carries no credential and must not,
 * so the suite is read from the public surface psg.bg's own CNSA challenge names as verifiable:
 * /api/agencies?pqc=1, which answers profile CNSA-2.0, offlineVerifiable true, the suite, and publicKeyHref
 * /.well-known/psg-signing-keys.json (ML-DSA-87, FIPS 204, SHA-384 key fingerprint).
 *
 * So the host of record is psg.bg, and the endpoint the doors are called at is whatever psg.bg says it mounts, read
 * from psg.bg at run time rather than written here. Pointing this gate straight at qpu would name the mounted server
 * instead of the one that serves it.
 */
/** The suite CNSA 2.0 replaces, pinned from the RFCs its own authors at NSA wrote; see the file's own header. */
export const PUBLICATION_ONE_FILE = '.vitepress/data/cnsa-1.0.txt'

export const PSG_WELL_KNOWN = 'https://psg.bg/.well-known/mcp.json'
export const PSG_PQC = 'https://psg.bg/api/agencies?pqc=1'
export const PSG_KEYS = 'https://psg.bg/.well-known/psg-signing-keys.json'
export const PSG_MCP = 'https://psg.bg/api/mcp'
/** The origin psg.bg mounts; reported, never called, since a call that skips the gateway proves nothing here. */
export const QPU_MCP = 'https://qpu.uuidna.com/api/mcp'
export const APPROVED_LEAN = 'lean/Qpu/General/Nist/cnsa2ApprovedAlgorithms.lean'
export const RECEIPT = '.vitepress/receipts/cnsa.json'
/** NSA's own publication of the suite, and the file a reader pins it to here. Unread while that file is absent: drop
 *  NSA's text in and the gate reads the suite from the publication itself, naming any algorithm it does not state. */
export const PUBLICATION = 'https://media.defense.gov/2022/Sep/07/2003071834/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS_.PDF'
export const PUBLICATION_FILE = '.vitepress/data/cnsa-2.0.txt'

export type CnsaReceipt = {
  phase: string; suite?: readonly string[]; address?: string; sha384?: string; sha512?: string
  sizes?: { sha384?: number; sha512?: number }; theorems?: readonly string[]; says?: string
}
export type Door = { member: string; argument: string | null }
export type Failing = { subject: string | null; rule: string }
/** One line of the suite's ledger: what the standard owes, what the doors answer with, and whether they meet. */
export type LedgerRow = {
  debit: string | null; credit: string | null; standard: string; status: string
  /** The second axis, per row: what a cryptanalytically relevant quantum computer leaves of this member. */
  shor: 'intact' | 'removed'
  /** Who carries this row as a debt while no credit stands behind it; null on a row that balances. */
  owedBy: string | null
}
export type CnsaVerdict = {
  holds: boolean; approved: number; served: number
  /** Rows where a credit stands behind a debit NSA states, and rows served under the proposal alone. */
  balanced: number; outside: number; ledger: LedgerRow[]
  /** How many blocking rows have nowhere recorded to collect them. */
  uncollected: number
  /** Rows this repository carries but cannot discharge: below the floor, and load-bearing for the peers. */
  owes: { subject: string; rule: string; to: string | null; reproduces: string | null }[]
  /** The two sides counted: debits, the credits that answer them, and the liabilities that carry the rest. */
  books: { debits: number; credits: number; liabilities: number; balances: boolean; owedBy: string }
  /** Each axis alone: what Grover leaves of a key, and what Shor leaves of a suite. The whole holds when both do. */
  axes: { grover: { holds: boolean; failing: Failing[] }; shor: { holds: boolean; failing: Failing[]; removes: string[] } }
  failing: Failing[]; next: { tool: string; arguments: Record<string, unknown> } | null
}

/** The standard as the kernel states it: the algorithms of Nist.cnsa2ApprovedAlgorithms, read from its Lean source. */
/**
 * EVERY KERNEL CLAIM ABOUT THE LENGTH OF THIS LIST, not only the one a reader thought to open.
 *
 * The first version of this reader opened cnsa2_approved_count.lean by name, which is how the fault was found and
 * also how a second one stayed hidden: cnsa3_verified_clean_of_cnsa2_vulns states the same length sideways, as
 * cnsa3CoinPatches.length = 8 together with cnsa3CoinPatches.length = cnsa2ApprovedAlgorithms.length, and naming
 * one file could never have seen it. So every file under the kernel that mentions the list is read, both the
 * direct form and the sideways one, and each file answers for its own number.
 */
/**
 * THE THIRD FORM: A LENGTH PINNED BY POSITION IN A VECTOR (owner, 2026-12-25, pointing at the double torus 10D
 * tests when asked which patch should die for a count).
 *
 * lean/Qpu/General/Movie/reflected.lean lists every register the kernel decides as one vector of lengths, and
 * every_register_is_the_length_the_kernel_decides pins that whole vector so no register is reflected on a figure
 * typed from memory. The approved list is the nineteenth entry. Neither reader above can see it: the theorem never
 * writes the list's name, only a number in a row of numbers, and the name lives in another file entirely.
 *
 * So this reader does what a person would: it reads the vector's definition for the ORDER of register names,
 * finds where the approved list sits, and takes that position out of the pinned row. Mechanical, and the only
 * form of this claim that a sideways or direct match was ever going to miss — which is how it survived the morning
 * edit and three rounds of fixing the files that were easier to find.
 */
/**
 * THE NAMED FORM, which is what the positional one became once the owner said to replace the integers with
 * meaningful names: a pin that writes ("cnsa2ApprovedAlgorithms", 7) needs no counting and no second file to be
 * read. positionalCountOf stays below for any row still pinned bare, and is tried only when no name is found.
 */
export const namedCountOf = (theorem: string | null, register: string): number | null => {
  const m = theorem?.match(new RegExp(`\\("${register}",\\s*(\\d+)\\)`, 'u'))
  return m?.[1] === undefined ? null : Number(m[1])
}

export const positionalCountOf = (definition: string | null, theorem: string | null, register: string): number | null => {
  if (definition === null || theorem === null) return null
  const names = [...definition.matchAll(/([A-Za-z0-9_.]+)\.length/gu)].map((m) => m[1] ?? '')
  const at = names.findIndex((n) => n === register || n.endsWith(`.${register}`))
  if (at < 0) return null
  const row = theorem.match(/=\s*\[([\d,\s]+)\]/u)?.[1]
  if (row === undefined) return null
  const pinned = row.split(',').map((x) => Number(x.trim()))
  const n = pinned[at]
  return n === undefined || Number.isNaN(n) ? null : n
}

export const kernelCountsOf = (dir: string, read: (p: string) => string | null, list: (d: string) => string[]):
  { file: string; states: number }[] =>
  list(dir).flatMap((file) => {
    const text = read(`${dir}/${file}`)
    if (text === null || !text.includes('cnsa2ApprovedAlgorithms')) return []
    const direct = text.match(/cnsa2ApprovedAlgorithms\.length\s*=\s*(\d+)/u)
    if (direct?.[1] !== undefined) return [{ file, states: Number(direct[1]) }]
    // sideways: some other list is stated equal to this one, and that list's own length is stated as a number
    const tied = text.match(/([A-Za-z0-9_]+)\.length\s*=\s*cnsa2ApprovedAlgorithms\.length/u)?.[1]
    if (tied === undefined) return []
    const n = text.match(new RegExp(`${tied}\\.length\\s*=\\s*(\\d+)`, 'u'))?.[1]
    return n === undefined ? [] : [{ file, states: Number(n) }]
  })

/** The names the kernel decides to be approved, as cnsa2_is_approved_decide asserts them one at a time. */
export const kernelDecidesOf = (lean: string | null): string[] =>
  [...(lean ?? '').matchAll(/cnsa2IsApproved\s+"([^"]+)"\s*=\s*true/gu)].map((m) => m[1] ?? '')

export const approvedOf = (lean: string): string[] => listOf(lean, 'cnsa2ApprovedAlgorithms')

/**
 * THE THOUSAND-BIT OBJECT, FACTORED, IN THE TABLE (owner, 2026-12-25, by voice: it has to be provable by the
 * tests left on the thousand-bit number, the prime factors of it plainly visible, "иначе няма никакво
 * доказателство" — otherwise there is no proof at all).
 *
 * Naming a rung the thousand-bit rung proves nothing about any thousand-bit number. The register's own object is
 * N = 2^999 + 1, which has exactly 1000 bits and is never written out; psg.bg factors it through its own door —
 * the textbook example algorithm-factor-1000-bit, tool algorithm, name shor — and the answer is pinned at
 * THOUSAND_BIT_FILE with the door it came from.
 *
 * THE PIN IS NOT TRUSTED, IT IS CHECKED, every run and offline: the twenty factors are multiplied back with
 * BigInt and must give N exactly, N must be 2^999 + 1, and its width must be the thousand the kernel's ladder
 * carries. Edit one digit of one factor and the product stops being the integer, which is the whole point of
 * putting the factors where a reader can see them instead of a sentence saying they were found.
 */
export const THOUSAND_BIT_FILE = '.vitepress/data/thousand-bit-factors.json'
export type ThousandBit = {
  bits: number; factors: string[]; product: boolean; isTwoPow999Plus1: boolean; width: boolean
  complete: boolean; verified: boolean; holds: boolean; door: string; integer: string
}
export const thousandBitOf = (json: string | null, width: number): ThousandBit | null => {
  if (json === null) return null
  let read: { integer?: string; bits?: number; factors?: string[]; complete?: boolean; verified?: boolean; door?: string }
  try { read = JSON.parse(json) } catch { return null }
  const factors = read.factors ?? []
  if (typeof read.integer !== 'string' || factors.length === 0) return null
  const n = BigInt(read.integer)
  const product = factors.reduce((acc, f) => acc * BigInt(f), 1n)
  const isTwoPow999Plus1 = n === 2n ** BigInt(width - 1) + 1n
  const widthHolds = n.toString(2).length === width
  const bits = read.bits ?? 0
  const all = product === n && isTwoPow999Plus1 && widthHolds && bits === width && read.complete === true && read.verified === true
  return {
    bits, factors, product: product === n, isTwoPow999Plus1, width: widthHolds,
    complete: read.complete === true, verified: read.verified === true, holds: all,
    door: read.door ?? '', integer: read.integer,
  }
}

/**
 * THE BOOKS CARRY A RECEIPT FROM PSG, OR THEY ARE NOT BOOKS (owner, 2026-12-25, by voice, asked and then asked
 * again rather than let it be passed on: "това баланс не може да падне, защото не си го направил с разписка през
 * PSG" — the balance cannot fail because it was never made with a receipt through PSG. "Защо не си го направил с
 * разписка за PSG?" The honest answer, which he supplied himself when the first one was too long: because the
 * connector was never used. A table was printed from this reader's own reading of its own files, and a reading
 * that answers to nothing outside itself is what every fault today has had in common.
 *
 * So the ledger is serialized to one canonical text, byte for byte, and psg.bg seals it through the connector —
 * seal { text, cnsa: true }, FIPS 180-4, which returns the fold address and SHA-384 of those exact bytes. The
 * receipt is pinned at BOOKS_FILE. Every run rebuilds the text from the rows it just read and hashes it here,
 * offline: equal digests mean the door saw these books, and anything else means it did not.
 *
 * WHICH IS WHY THE BALANCE CAN NOW FAIL. Add a member, drop one, change a status, and the digest moves off the
 * receipt; the books go unsealed until someone takes the new text through the connector and pins what comes back.
 * No argument made here can restore them, because no argument here computes a SHA-384 that psg.bg did not.
 */
/**
 * A DEBT NEEDS SOMEWHERE TO BE COLLECTED (owner, 2026-12-25: "тръгни по XMSS", and the standing law of this tree:
 * use github issues to coordinate work between the repos).
 *
 * Naming the debtor was the first step and blocking was the second; neither of them collects anything. XMSS is
 * owed by https://psg.bg/api/agencies?pqc=1 — the suite there fills a role it labels "Stateful hash-based
 * signatures" with HSS/LMS alone, while the NIST SP 800-208 it cites specifies LMS/HSS and XMSS/XMSS^MT, and
 * NSA's Table I names both — and that measurement is now filed where the door's own repository can answer it.
 *
 * DEBTS_FILE records, per blocking row, where it is being collected. The key is the gate's own rule and subject,
 * so a row whose wording changes loses its reference and reports as uncollected rather than silently inheriting
 * another row's. Nothing here excuses a debt: the row still blocks, and the reference is reported beside it so a
 * reader can see whether anyone has actually asked the debtor.
 */
export const DEBTS_FILE = '.vitepress/data/debts.json'
/** Where one row is being collected, by the gate's own rule and subject; null when nowhere. */
export const collectedFor = (f: { rule: string; subject: string | null }, collecting: Record<string, string>): string | null =>
  collecting[`${f.rule}:${f.subject}`] ?? null

export const collectingOf = (json: string | null): Record<string, string> => {
  try { const c = JSON.parse(json ?? '')?.collecting; return c && typeof c === 'object' ? c : {} } catch { return {} }
}

export const BOOKS_FILE = '.vitepress/receipts/cnsa-books.json'

/** The canonical text of the books: the rows as they stand, then the two sides, then what the kernel states. */
export const booksText = (
  ledger: readonly LedgerRow[],
  books: { debits: number; credits: number; liabilities: number; owedBy: string; statedCounts: readonly { file: string; states: number }[] },
): string => [
  `CNSA ledger, books of ${books.owedBy}`,
  ...ledger.map((r) => `${r.debit ?? '-'} | ${r.credit ?? '-'} | ${r.status} | ${r.shor} | ${r.owedBy ?? '-'}`),
  `debits ${books.debits} credits ${books.credits} liabilities ${books.liabilities}`,
  `kernel states ${books.statedCounts.map((k) => `${k.file}=${k.states}`).join(' ')}`,
].join('\n')

/**
 * THE ADDRESS LAYER EARNS ITS STATUS BY COMPUTATION, NOT BY COMMENT (owner, 2026-12-25: fix it).
 *
 * Two SHA-256 call sites were reported as unapproved all day, and both are deliberate. src/0/index.ts says so in
 * its own words — the address protocol, not the integrity layer, RFC 9562 v8 over the first sixteen octets, "and
 * verify:cnsa names it for that, with no exception made" — and scripts/verify/statements.ts records that SHA-384
 * was tried there once and broke the shared key, computing cc5d7355 where the peer publishes 9b7cc563. Both
 * explanations are true and neither is admissible: a comment that excuses its own file is the shape this gate has
 * been deleting all day.
 *
 * WHAT IS ADMISSIBLE is the peers' own publication. src/research/statement-manifest.json carries verifiedAgainst:
 * a statement and the UUID millennium-solutions computes for it, in another repository. This reads that anchor and
 * recomputes it through BOTH implementations — statementUuid here and toUuid in src/0 — and a file earns the
 * status only by returning the peer's address. Measured: both return 9b7cc563-1d97-8dc2-b439-32322d3b9987.
 *
 * SO THE TWO KINDS OF SHA-256 ARE NO LONGER ONE ROW. A digest the peers' addresses depend on is reported as
 * address-protocol, an obligation to the peers that this repository cannot discharge alone; a digest below the
 * floor with no peer address behind it stays a counterexample, as it was. And the status is not permanent: if
 * either implementation stops reproducing the anchor, every SHA-256 use is a counterexample again and the broken
 * reproduction is itself one, because what the exemption rests on would have gone.
 */
export const MANIFEST_FILE = 'src/research/statement-manifest.json'
export type AddressProtocol = {
  peer: string | null; source: string | null; byStatements: string | null; bySrcZero: string | null
  holds: boolean; files: string[]
}

export function addressProtocolOf(
  manifest: string | null,
  compute: { statements: (s: string) => string; srcZero: (s: string) => string; normalise: (s: string) => string },
): AddressProtocol {
  const none: AddressProtocol = { peer: null, source: null, byStatements: null, bySrcZero: null, holds: false, files: [] }
  let anchor: { statement?: string; uuid?: string; source?: string }
  try { anchor = JSON.parse(manifest ?? '')?.verifiedAgainst ?? {} } catch { return none }
  if (typeof anchor.statement !== 'string' || typeof anchor.uuid !== 'string') return none

  const byStatements = ((): string | null => { try { return compute.statements(anchor.statement) } catch { return null } })()
  const bySrcZero = ((): string | null => { try { return compute.srcZero(compute.normalise(anchor.statement)) } catch { return null } })()
  const files = [
    ...(byStatements === anchor.uuid ? ['scripts/verify/statements.ts'] : []),
    ...(bySrcZero === anchor.uuid ? ['src/0/index.ts'] : []),
  ]
  return {
    peer: anchor.uuid, source: anchor.source ?? null, byStatements, bySrcZero,
    holds: files.length === 2, files,
  }
}

/** One rung of the CNSA ladder as the kernel states it: a version, the key it carries, and what that key leaves. */
export type Rung = {
  rung: number; version: number; keyBits: number; floorBits: number; capacityBits: number
  thousandBit: boolean; apex: boolean
  /**
   * EVERY DIRECTION, AND WHAT EACH LEAVES BEHIND (owner, 2026-12-25, by voice: the 7D matrix works in every
   * direction and every dimension, as the double torus does, and a reading that only climbs drops most of it).
   *
   * The ladder was read upward alone — doubling from rung zero and stopping — because the question put to this
   * gate was membership, and membership is asked in one direction: does the host serve what the standard names.
   * The kernel states more than that and states it as decided fact. cnsa_climb_and_reverse_undo_each_other: the
   * descent is the climb read backwards, not a second computation, and the pair is an involution that loses no
   * bit. cnsa_ladder_reverses_to_rung_zero_from_any_height: a rung's key divided by the mint of that rung returns
   * rung zero's key exactly, from any height, so every rung reverses to CNSA 2.0 and not to something near it.
   * cnsa_neither_direction_leaves_a_remainder: the fold raised by the base is the apex, the apex less the fold is
   * the base, and the apex leaves no remainder on the base.
   *
   * So each row carries where it goes in each direction and the remainder that direction leaves. A remainder
   * anywhere is a counterexample, because an involution that loses something is not one.
   */
  up: number | null; down: number | null; toZero: number; remainder: number
}

/** Where the kernel keeps the ladder; each theorem is one file, decided by the kernel, never evaluated here. */
export const LADDER_LEAN = 'lean/Qpu/General/Nist'

/**
 * THE CNSA MATRIX, AND WHAT THE THOUSAND-BIT OBJECT HAS TO DO WITH IT (owner, 2026-12-25: "find the CNSA matrix
 * with relation to the 1000bit").
 *
 * It was not invented for this gate and it is not a list: the kernel carries it as a ladder whose rungs double
 * without a gap. cnsaRungVersion r = r + coins, cnsaRungKeyBits r = mint (vertices + r), the Grover floor is a
 * coin's share of the key and the sponge capacity a coin's multiple of it, with coins 2, vertices 8, mint k = 2^k
 * and the apex at hexbit + seed = 5. So rung zero is CNSA 2.0 at 256 bits with the 128-bit floor the deployed suite
 * accepts, and rung five is CNSA 7.0 at 8192 with a 4096-bit floor and a 16384-bit sponge.
 *
 * The thousand-bit object is the register's own: thousandBits = (vertices + coins)^n = 10^3. Its relation to the
 * ladder is cnsa_five_is_the_thousand_bit_rung, decided by the kernel — rung three carries version five and is the
 * FIRST whose Grover floor covers a thousand bits (1024 ≥ 1000), while the rung below leaves 512 and does not
 * reach. That theorem also states, in its own words, that having a standard to sit in is not the same as being
 * solved, which is the whole distinction this gate was built to keep.
 *
 * THIS IS WHAT A CRITERION LOOKS LIKE, as against the list that was typed here this morning. A rung decides
 * membership by arithmetic that holds before anyone is asked and whatever any door answers: bits in, rung out. It
 * cannot be satisfied by observing what a server happens to serve, which is exactly why it is worth reading.
 *
 * Read, never recomputed: the numbers come from the theorem texts the kernel accepted. A ladder this file derived
 * for itself would be this file agreeing with this file.
 */
export const ladderOf = (apexText: string, thousandText: string, zeroText: string): Rung[] => {
  const num = (text: string, name: string): number | null => {
    // ONE LINE, NOT ONE FILE. Written to run on, this pattern read the import line that names the same definition,
    // crossed the newline and took the first number anywhere below it: cnsaRungKeyBits came back 5, the apex rung,
    // instead of 8192, its key. A statement is a line here, so the reader stops at the end of one.
    const m = new RegExp(`${name}[^=\\n]*=\\s*(\\d+)`, 'u').exec(text)
    return m === null ? null : Number(m[1])
  }
  const apex = num(apexText, 'cnsaApexRung') ?? null
  // The version law is read, not assumed. The apex theorem states both the rung and the version it carries, so the
  // offset between them is the kernel's own; writing `rung + 2` here was this file computing the ladder it claims
  // only to read, and it would have gone on reporting CNSA 2.0 at rung zero however the kernel was restated.
  const apexVersion = num(apexText, 'cnsaRungVersion')
  const apexKey = num(apexText, 'cnsaRungKeyBits')
  const zeroKey = num(zeroText, 'cnsaRungKeyBits')
  const thousand = /1000\s*≤\s*cnsaRungFloorBits/u.test(thousandText) ? /cnsaRungVersion\s+_root_\.n\s*=\s*(\d+)/u.exec(thousandText)?.[1] : undefined
  if (apex === null || apexKey === null || zeroKey === null || apexVersion === null) return []
  const offset = apexVersion - apex
  const rungs: Rung[] = []
  for (let r = 0; r <= apex; r += 1) {
    const keyBits = zeroKey * 2 ** r
    const floorBits = keyBits / 2
    rungs.push({
      rung: r, version: r + offset, keyBits,
      // up is the climb, down the descent read backwards from it, toZero the reverse from this height in one step
      up: r === apex ? null : keyBits * 2,
      down: r === 0 ? null : keyBits / 2,
      toZero: Math.floor(keyBits / 2 ** r),
      remainder: keyBits % 2 ** r, floorBits, capacityBits: keyBits * 2,
      // the kernel decided which rung is the thousand-bit one; this only marks the row it named
      thousandBit: thousand !== undefined && r + offset === Number(thousand),
      apex: r === apex,
    })
  }
  // the ladder the kernel states must be the ladder this doubling reaches, or the reading is wrong and says so
  const top = rungs[rungs.length - 1]
  if (top === undefined || top.keyBits !== apexKey) return []
  // the involution, checked on the rows themselves: every reverse lands on rung zero and leaves nothing over, and
  // each descent is the rung below rather than a number near it
  const reverses = rungs.every((r) => r.toZero === zeroKey && r.remainder === 0)
  const descends = rungs.every((r, i) => r.down === null || r.down === rungs[i - 1]?.keyBits)
  return reverses && descends ? rungs : []
}


/**
 * DEBIT THE STANDARD, CREDIT THE DOORS (owner, 2026-12-25: "debit CNSA 2.0 credit CNSA 7D proposal").
 *
 * The suite is read as a ledger, because that is what a compliance claim is. On the debit side, what NSA requires,
 * in NSA's own names. On the credit side, what psg.bg states for itself at /api/agencies?pqc=1 — offlineVerifiable,
 * signed under ML-DSA-87 — never a list written here and never an answer collected from an origin behind it.
 *
 * A LIST WRITTEN HERE WAS THE FIRST ATTEMPT AND IT WAS CIRCULAR. On 2026-12-25 this file briefly carried a kernel
 * list named cnsa7dProposed, typed after watching which door answered, and a rule that a served member the list
 * carried refuses nothing. That is served implies listed implies accepted: the gate read back its own observation
 * and called it a standard, which is the exact fault this gate exists to refuse. The owner named it in one line and
 * it is gone. A proposal is a criterion that decides membership before the measurement, and until this tree states
 * one, the credit side reports what was measured and claims nothing about any suite.
 */

const listOf = (lean: string, name: string): string[] => {
  const body = new RegExp(`def ${name}\\s*:\\s*List String\\s*:=\\s*\\[([^\\]]*)\\]`, 'u').exec(lean)?.[1]
  return body === undefined ? [] : [...body.matchAll(/"([^"]+)"/gu)].map((m) => m[1]!)
}

/** A member's door at qpu: the argument of the crypto tool whose own description names it, never a mapping typed here.
 *  A name is matched on its letters and digits alone, so AES-256 finds the argument that says AES-256-GCM. */
const letters = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]+/gu, '')
/**
 * One member named as another: the same letters, one name beginning the other (SLH-DSA-256 under SLH-DSA), or one
 * name being a slash-separated part of the other.
 *
 * Module scope since 2026-12-25, because the door probe compares members too and a local could not be reached. The
 * slash reading was added the same day, when the kernel list took NSA's own name for the Leighton-Micali row, LMS,
 * and psg.bg went on publishing HSS/LMS: one name is the hierarchical form SP 800-208 defines over the other, and
 * refusing the match would have called the served member unapproved on a spelling. Only a slash splits a name, so
 * SHA-384 and SHA-512 stay two members and no suffix ever matches a row it does not belong to.
 */
/**
 * THE SECOND AXIS: WHAT IS LEFT UNDER SHOR (owner, 2026-12-25: add it, "и останалите свидетели да работят
 * заедно и поотделно" — the witnesses to work together and separately).
 *
 * One axis was never enough and the pinned sources say why. Grover halves a symmetric key, which is the ladder's
 * floor and the reason CNSA 1.0 and CNSA 2.0 stand on one rung at 256 bits: both encrypt with AES-256 and hash
 * with SHA-384. Shor does something else entirely — it does not halve an asymmetric key, it removes it — and that
 * is the whole difference between the two suites, invisible on the first axis.
 *
 * NEITHER AXIS IS WRITTEN HERE. The members Shor removes are exactly the ones NSA itself stopped naming when it
 * published the newer suite: supersededOf reads that difference between .vitepress/data/cnsa-1.0.txt and
 * .vitepress/data/cnsa-2.0.txt — ECDSA, ECDH, DH, RSA-3072, RSA-4096 — and this reads nothing further. A member
 * the current publication still names is left standing, because the publication is what decides.
 *
 * TOGETHER AND SEPARATELY. Each axis carries its own counterexamples and its own verdict, so a reader learns
 * which one failed without reading the other, and the suite holds only when both do. A suite can be whole under
 * Grover and gone under Shor — that is CNSA 1.0 exactly, 128 bits of symmetric floor beside an asymmetric side
 * that a cryptanalytically relevant quantum computer takes whole — and a single verdict would have reported it as
 * healthy. Two axes that only ever agreed would be one axis written twice.
 */
export const shorRemoves = (members: readonly string[], superseded: readonly string[]): string[] =>
  // ONCE PER MEMBER. A name sits on both sides of the ledger — approved and served — so filtering the two lists
  // together reported RSA-3072 twice, which is one algorithm counted as two counterexamples. What is removed is
  // removed once, whatever number of places it was written in.
  [...new Set(members.filter((m) => superseded.some((o) => same(m, o))))]

/**
 * WHAT THE OLDER SUITE NAMES AND THE NEWER DOES NOT (owner, 2026-12-25: CNSA 1.0 "по източник" — by source).
 *
 * Both texts are pinned, so neither this file nor anyone reading it has to remember which algorithms were left
 * behind. CNSA 1.0 establishes keys and signs with ECDH and ECDSA over P-384 and with RSA and DH at 3072 or 4096
 * bits; CNSA 2.0's Table III names CRYSTALS-Kyber and CRYSTALS-Dilithium at Level V in their place. AES-256 and
 * SHA-384 appear in both and are therefore not superseded by anything.
 *
 * A name the old text states and the new one does not is a name a CNSA 2.0 list must not carry. The check is a
 * difference between two pinned publications, which is why it cannot be argued with: putting RSA-3072 back into
 * the approved list would need the newer publication to start naming it.
 */
export const supersededOf = (older: string, newer: string): string[] => {
  // WORD BOUNDARIES, NOT A BLOB. The first reading of this compared each name against the newer text with its
  // punctuation stripped out, as the suite comparison does. DH then came back as stated, because "and hardware"
  // carries d-h once the space is gone; a two-letter name has no meaning as a substring of a run-together page.
  // Each name is looked for as a word in the text as published.
  const found = [...older.matchAll(/\b(ECDSA|ECDH|RSA-\d{4}|DH)\b/gu)].map((m) => m[1]!)
  return [...new Set(found)].filter((name) => !new RegExp(`\\b${name}\\b`, 'u').test(newer))
}

const same = (a: string, b: string): boolean => {
  const [x, y] = [letters(a), letters(b)]
  if (x === y || x.startsWith(y) || y.startsWith(x)) return true
  const parts = (s: string): string[] => s.split('/').map(letters).filter((p) => p.length > 0)
  return parts(a).includes(y) || parts(b).includes(x)
}
export const doorsOf = (
  members: readonly string[],
  properties: Readonly<Record<string, { description?: string }>>,
): Door[] => members.map((member) => {
  const key = letters(member)
  const found = Object.entries(properties).find(([, p]) => {
    const said = letters(p.description ?? '')
    return said.includes(key) || (key.length > 6 && said.includes(key.slice(0, 6)))
  })
  return { member, argument: found?.[0] ?? null }
})

const hexLen = (h: string | undefined): number => (typeof h === 'string' ? h.replace(/[^0-9a-f]/giu, '').length : 0)

/** A row of NSA's table, as the pinned publication writes it: the four cells, under the heading they stand below. */
export type Row = { algorithm: string; purpose: string; specification: string; parameters: string; section: string }
/** One primitive this tree itself calls, where it is called, and what NSA's table says about it. */
export type Use = { file: string; line: number; call: string; family: string; parameter: string | null; row: string | null; general: boolean }

/** NSA's table read as a table: every line of four cells, carrying the heading above it. Nothing is typed here. */
export const rowsOf = (publication: string): Row[] => {
  let section = ''
  const rows: Row[] = []
  for (const raw of publication.split('\n')) {
    const line = raw.trim()
    const cells = line.split(' | ').map((c) => c.trim())
    if (cells.length === 4 && /[a-z]/u.test(cells[1]!) && cells[1]!.split(' ').length > 2) {
      rows.push({ algorithm: cells[0]!, purpose: cells[1]!, specification: cells[2]!, parameters: cells[3]!, section })
    } else if (/Algorithms$/u.test(line) || /Applications$/u.test(line)) section = line
  }
  return rows
}

/** The names a row calls its algorithm: the short names NSA writes in capitals, such as AES, SHA, SHA3, ML-KEM,
 *  ML-DSA, LMS, XMSS and the superseded CRYSTALS names. A family is never a substring of prose: Xtended holds "ed",
 *  and ed25519 is not XMSS. */
export const namesOf = (row: Row): string[] => [...row.algorithm.matchAll(/\b[A-Z][A-Z0-9]*(?:-[A-Z][A-Za-z0-9]*)*\b/gu)].map((m) => m[0]!)

/** NSA's table judging one call. The row whose own name begins the call names its family, longest name first, and
 *  what the call has left over is the parameter that row must admit: sha256 is SHA at 256, which "Use SHA-384 or
 *  SHA-512" does not admit, while aes-256-gcm is AES at 256, which "Use 256-bit keys" does. A call no row names —
 *  ed25519, rsa — stands under no row at all. */
export const judgeCall = (call: string, rows: readonly Row[]): { row: Row | null; family: string | null; parameter: string | null } => {
  const asked = letters(call)
  const named = rows
    .flatMap((row) => namesOf(row).map((name) => ({ row, name })))
    .filter(({ name }) => asked.startsWith(letters(name)))
    .sort((a, b) => letters(b.name).length - letters(a.name).length)
  for (const { row, name } of named) {
    const rest = asked.slice(letters(name).length)
    const parameter = /^([0-9]+)/u.exec(rest)?.[1] ?? null
    const cell = letters(`${row.algorithm} ${row.parameters}`)
    const admits = /all parameters approved/iu.test(row.parameters)
      || (parameter !== null && (cell.includes(`${letters(name)}${parameter}`) || cell.includes(`${parameter}bit`)))
    if (admits) return { row, family: name, parameter }
  }
  const first = named[0]
  return { row: null, family: first?.name ?? null, parameter: first ? /^([0-9]+)/u.exec(asked.slice(letters(first.name).length))?.[1] ?? null : null }
}

/** Every primitive call in the tree's own sources, with the file and line that makes it. Build output is not source. */
export const CALL_PATTERN = /(?:createHash|createHmac|createCipheriv|createDecipheriv|generateKeyPairSync|createSign|createVerify)\(\s*['"]([A-Za-z][A-Za-z0-9-]{1,24})['"]|subtle\.digest\(\s*['"]([A-Za-z][A-Za-z0-9-]{1,24})['"]/gu
/** sign and verify are named by code of our own too, so here a primitive is only what carries its parameter: an
 *  algorithm says 'sha256' or 'ml-dsa-87', while generateKeyPair('Alice') names a person in a worked example. */
export const LOOSE_PATTERN = /(?:\.sign|\.verify|generateKeyPair)\(\s*['"]([A-Za-z][A-Za-z-]*[0-9][A-Za-z0-9-]*)['"]/gu
export const usesOf = (files: ReadonlyMap<string, string>, rows: readonly Row[]): Use[] => {
  const uses: Use[] = []
  for (const [file, text] of files) {
    for (const [i, line] of text.split('\n').entries()) {
      for (const m of [...line.matchAll(CALL_PATTERN), ...line.matchAll(LOOSE_PATTERN)]) {
        const call = (m[1] ?? m[2])!
        if (/^(hex|utf8|base64|binary|json|text)$/iu.test(call)) continue
        const { row, family, parameter } = judgeCall(call, rows)
        uses.push({ file, line: i + 1, call, family: family ?? '', parameter, row: row?.algorithm ?? null, general: /General/u.test(row?.section ?? '') })
      }
    }
  }
  return uses
}

/** Every side judged: what the door served, what the kernel approves, which member has a door, and the publication. */
export function cnsaVerdict(input: {
  readonly approved: readonly string[]
  readonly receipt: CnsaReceipt | null
  readonly doors: readonly Door[]
  /** NSA's text as a reader pinned it, or null while PUBLICATION_FILE is absent. */
  readonly publication: string | null
  /** Every primitive the tree's own sources call, judged against the table's rows. */
  readonly uses?: readonly Use[]
  /** What psg.bg answered a caller with no bearer, when it answered nothing else; null when the gateway opened. */
  readonly gatewayClosed?: string | null
  /** Names the superseded publication states that the current one does not; empty while the older text is absent. */
  readonly superseded?: readonly string[]
  /** The host of record, which carries every debit no credit answers. Read from the authority, never assumed. */
  readonly owedBy?: string
  /** The thousand-bit object as the door factored it, checked here; null while the pin is absent. */
  readonly thousandBit?: ThousandBit | null
  /** Every kernel file that states a length for the list, with the number it states. */
  readonly kernelCounts?: readonly { file: string; states: number }[]
  /** The SHA-384 psg.bg returned over the canonical books text, as pinned; null while no receipt is on file. */
  readonly booksSeal?: { sha384: string; address: string } | null
  /** The cross-repository address protocol as recomputed against the peers' published anchor; null when unread. */
  readonly address?: AddressProtocol | null
  /** Where each blocking row is being collected, keyed by rule and subject; empty while nothing is filed. */
  readonly collecting?: Record<string, string>
  /** The members the kernel decides to be approved, one name at a time; empty while that theorem is unreadable. */
  readonly kernelDecides?: readonly string[]
}): CnsaVerdict {
  const { approved, receipt, doors, publication, uses = [], gatewayClosed = null, superseded = [], owedBy = PSG_PQC, thousandBit = null, kernelCounts = [], kernelDecides = [], booksSeal = null, address = null, collecting = {} } = input
  const publicationRead = publication !== null
  const said = letters(publication ?? '')
  // A publication states a member when its name appears as one run, or when every part of three letters or more does:
  // NSA writes "LMS and HSS" for HSS/LMS, so the parts decide, and SLH-DSA-256 is stated only where "slh" itself is.
  // This reads names, and the receipt lists every member with its verdict so the parameter sets are read beside it.
  const statedIn = (member: string): boolean => {
    const parts = member.toLowerCase().split(/[^a-z0-9]+/u).filter((x) => x.length >= 3)
    return said.includes(letters(member)) || (parts.length > 0 && parts.every((x) => said.includes(x)))
  }
  const addressFiles = address?.holds === true ? address.files : []
  const suite = receipt?.suite ?? []
  const failing: Failing[] = [
    ...(receipt === null ? [{ subject: null, rule: 'no-receipt' }] : []),
    ...(approved.length === 0 ? [{ subject: null, rule: 'no-standard' }] : []),
    ...approved.filter((a) => !suite.some((s) => same(s, a))).map((a) => ({ subject: a, rule: 'owed' })),
    // A SERVED MEMBER THE STANDARD DOES NOT NAME IS STILL UNAPPROVED. For one day this rule had an exception for a
    // list written in this tree, and the exception was circular; the rule is as it was.
    ...suite.filter((s) => !approved.some((a) => same(s, a))).map((s) => ({ subject: s, rule: 'unapproved' })),
    // ONE CLOSED GATEWAY IS ONE FACT, NOT ONE PER MEMBER. When psg.bg refuses a caller with no bearer — today 401,
    // fail-closed, which is the gateway working — this gate never sees the tool schema, so every member looks
    // doorless and every seal looks missing. Counting that seven times would be counting the same silence as seven
    // measurements. It is reported once, by what psg.bg actually said, and the rules that can only be answered
    // through the gateway stand down until a caller with standing asks them.
    ...(gatewayClosed === null
      ? [
        ...doors.filter((d) => d.argument === null).map((d) => ({ subject: d.member, rule: 'no-door' })),
        ...(receipt !== null && hexLen(receipt.sha384) === 96 ? [] : [{ subject: 'SHA-384', rule: 'digest' }]),
        ...(receipt !== null && hexLen(receipt.sha512) === 128 ? [] : [{ subject: 'SHA-512', rule: 'digest' }]),
        ...(receipt !== null && typeof receipt.address === 'string' && receipt.address.length > 0 ? [] : [{ subject: null, rule: 'address' }]),
        ...(receipt !== null && (receipt.theorems?.length ?? 0) > 0 ? [] : [{ subject: null, rule: 'theorem' }]),
      ]
      : [{ subject: gatewayClosed, rule: 'gateway-closed' }]),
    // read, the publication decides the standard itself: an algorithm the kernel approves and NSA does not state is
    // not CNSA 2.0, whatever this tree holds
    // what the tree approves is one question; what the tree itself computes with is the other, and a suite nobody
    // uses is a claim. Every call this tree makes stands under a row of NSA's table or it is named here with its line
    // a SHA-256 the peers' own published addresses depend on is an obligation to them, reported as such and not
    // as a careless digest; the status is earned by reproducing their anchor and lost the moment it stops
    ...uses.filter((u) => u.row === null && !addressFiles.includes(u.file)).map((u) =>
      ({ subject: `${u.call} at ${u.file}:${u.line}`, rule: 'uses-unapproved' })),
    // and if the anchor stops being reproduced, nothing above is exempt and the break is itself a counterexample
    ...(address !== null && !address.holds
      ? [{ subject: `statements ${address.byStatements ?? 'threw'} · src/0 ${address.bySrcZero ?? 'threw'} · peer ${address.peer ?? 'absent'}`, rule: 'address-broken' }]
      : []),
    ...uses.filter((u) => u.row !== null && !u.general).map((u) => ({ subject: `${u.call} at ${u.file}:${u.line}`, rule: 'uses-restricted' })),
    ...(publicationRead ? approved.filter((a) => !statedIn(a)).map((a) => ({ subject: a, rule: 'unpublished' })) : [{ subject: PUBLICATION, rule: 'standard-unread' }]),
    // a member the suite this one replaced carried, and this one does not, has no place in a CNSA 2.0 list
    ...approved.filter((a) => superseded.some((o) => same(a, o))).map((a) => ({ subject: a, rule: 'superseded' })),
  ]
  // the next call belongs to a member of the suite; a call site of our own is ours to change, not qpu's to serve
  const first = failing.find((f) => f.subject !== null && ['owed', 'unapproved', 'no-door', 'unpublished'].includes(f.rule))
  const argument = first ? doors.find((d) => same(d.member, first.subject!))?.argument ?? null : null

  // THE LEDGER. One row per member NSA names: the debit is what the standard requires, the credit is the member the
  // doors answer with, and the row balances when a credit stands behind the debit. Below the line, each credit the
  // proposal carries and the standard does not — served, and stated as a proposal rather than as compliance.
  const ledger = [
    ...approved.map((member) => {
      const credit = suite.find((s) => same(s, member)) ?? null
      return {
        debit: member,
        credit,
        standard: statedIn(member) ? 'stated' : 'unpublished',
        status: credit === null ? 'owed' : statedIn(member) ? 'balanced' : 'unpublished',
        shor: superseded.some((o) => same(member, o)) ? 'removed' : 'intact',
        // A DEBIT WITH NO CREDIT IS A LIABILITY, NOT A HOLE (owner, 2026-12-25, on the owed row: "balance").
        // Double entry does not let a row go missing: what is owed is carried on the other side with the name of
        // whoever owes it, and the two sides come out equal by construction. The gate stays red — the debt is
        // outstanding, not forgiven — but the register balances as a register, which is the only way an owed row
        // can be counted rather than merely noticed.
        owedBy: credit === null ? owedBy : null,
      }
    }),
    ...suite
      .filter((s) => !approved.some((a) => same(s, a)))
      .map((s) => ({ debit: null, credit: s, standard: 'not stated by NSA', status: 'unapproved', owedBy: null, shor: (superseded.some((o) => same(s, o)) ? 'removed' : 'intact') as 'intact' | 'removed' })),
  ]

  // THE TWO AXES, APART AND THEN TOGETHER. Shor's axis is the suite's own: a member the newer publication stopped
  // naming is removed, not weakened, and no amount of key doubling on the first axis answers for it. Every other
  // rule is Grover's axis and the standard's: owed, unapproved, superseded, the digests, the doors.
  // The books: every member the standard names is either answered by a credit or carried as a liability, and the
  // two sides are equal or the reading of the ledger is wrong. This is arithmetic over the rows themselves, so it
  // cannot be satisfied by anything but the rows: a member that fell out of both columns would show here at once.
  const debits = ledger.filter((r) => r.debit !== null).length
  const credits = ledger.filter((r) => r.debit !== null && r.credit !== null).length
  const liabilities = ledger.filter((r) => r.owedBy !== null).length

  // A BALANCE THAT CANNOT FAIL IS NOT A BALANCE (owner, 2026-12-25, on the first books this gate printed: "тук не
  // виждам баланс … тук веднага замаскира пропусната работа. Една теорема ти липсва" — the balance masks missed
  // work, and a theorem is missing).
  //
  // The first reading of these books compared debits against credits plus liabilities. Every row is exactly one of
  // the two — a credit stands behind it or it is carried as a debt — so the sum was an identity this reader had
  // arranged, true of any list whatsoever, and it printed "balances: true" over a standard that was short a member.
  // That is the same fault as the typed list of a proposed suite and the one gateway counted as seven doors, in
  // accounting clothes: a rule that cannot fail reports nothing and hides what it covers.
  //
  // So the books are balanced against something this reader does not control: the kernel's own count, stated as a
  // decided theorem over the same list, and the membership the kernel decides one name at a time. A list quietly
  // shortened by an editor disagrees with its theorem at once, which is exactly what happened here and what nothing
  // caught, because nothing was looking.
  const counted = {
    debits, credits, liabilities, owedBy, statedCounts: kernelCounts,
    balances: debits === credits + liabilities && kernelCounts.every((k) => k.states === debits),
  }
  // the receipt is checked against the rows themselves, not against a claim about them
  const text = booksText(ledger, counted)
  const digest = createHash('sha384').update(text).digest('hex')
  const sealed = booksSeal !== null && booksSeal.sha384 === digest
  const books = { ...counted, sha384: digest, sealed, sealedAs: sealed ? booksSeal.address : null,
    balances: counted.balances && sealed }

  // AN OBLIGATION IS NAMED, AND IT BLOCKS (owner, 2026-12-25, asked whether a liability with a named debtor should
  // block the gate or be carried as the address layer was being carried: "Да блокира").
  //
  // The first reading of this gate carried them. The argument was that a gate refusing what the refuser cannot
  // change refuses forever and teaches nobody — and the owner's answer is that a debt someone else can discharge
  // is still a debt, which is the whole of double entry: a liability does not stop being owed because the debtor
  // is not in the room. So the rows below are reported in their own category, with the peer they answer to and the
  // address they reproduce, and they are also counted among the counterexamples. Both at once: naming a debt
  // correctly and collecting it are different acts, and the earlier reading confused them.
  //
  // THE CONSEQUENCE IS NOT HIDDEN HERE. verify:cnsa is red until psg.bg serves XMSS, until the gateway answers a
  // caller that carries a key, and until uuidna, qpu and ceccec move the address protocol together. No release
  // passes a red gate, so 1.6.0 waits on those three and not on anything this file can decide.
  const owes = uses.filter((u) => u.row === null && addressFiles.includes(u.file)).map((u) =>
    ({ subject: `${u.call} at ${u.file}:${u.line}`, rule: 'address-protocol', to: address?.source ?? null, reproduces: address?.peer ?? null }))

  const removes = shorRemoves([...approved, ...suite], superseded)
  const shorFailing = removes.map((m) => ({ subject: m, rule: 'shor-removes' }))
  const groverFailing = failing
  // an unbalanced register is a fault of this reader, not of the host, and it is named as one
  const bookkeeping = books.balances ? [] : [{ subject: `${debits} debit(s), ${credits} credit(s), ${liabilities} liability(ies)`, rule: 'unbalanced' }]
  // a thousand-bit rung whose object is not factored back to itself is a label, and the gate says so
  const thousand = thousandBit === null || thousandBit.holds
    ? []
    : [{ subject: `${thousandBit.factors.length} factor(s): product ${thousandBit.product}, width ${thousandBit.width}`, rule: 'thousand-bit-unproved' }]
  // the kernel decides membership name by name; a name it decides in that is not in the list read here is a
  // disagreement between two readings of one list, and the gate names it rather than averaging it away
  const strays = kernelDecides.filter((m) => !approved.some((a) => same(a, m)))
  const kernelFailing = [
    ...kernelCounts.filter((k) => k.states !== approved.length).map((k) =>
      ({ subject: `${k.file} states ${k.states}, list reads ${approved.length}`, rule: 'count-disagrees' })),
    ...strays.map((m) => ({ subject: m, rule: 'decided-but-absent' })),
  ]
  // books nobody outside this reader has seen are not books, and no reasoning here can seal them
  const unsealed = sealed ? [] : [{ subject: `sha384 ${digest.slice(0, 16)} is not the receipt on file`, rule: 'books-unsealed' }]
  // the obligations are counted here, not only listed: owed is owed, whoever owes it
  const owedRows = owes.map((o) => ({ subject: `${o.subject} · owed to ${o.to ?? 'a peer'}`, rule: o.rule }))
  const both = [...groverFailing, ...shorFailing, ...bookkeeping, ...thousand, ...kernelFailing, ...unsealed, ...owedRows]

  // THE REFERENCE RIDES BESIDE THE ROW, NOT INSIDE IT. Attaching it to every failing changed the shape of a row
  // that a dozen cases compare literally, and a counterexample is what it is whether or not anyone has filed it.
  // So the count lives here and the lookup is one function both this gate and its cases call.
  const uncollected = both.filter((f) => collectedFor(f, collecting) === null).length

  return {
    holds: both.length === 0,
    uncollected,
    axes: {
      grover: { holds: groverFailing.length === 0, failing: groverFailing },
      shor: { holds: shorFailing.length === 0, failing: shorFailing, removes },
    },
    approved: approved.length,
    served: suite.length,
    balanced: ledger.filter((r) => r.status === 'balanced').length,
    outside: ledger.filter((r) => r.status === 'unapproved').length,
    books, booksFile: BOOKS_FILE,
    address, addressFile: MANIFEST_FILE,
    debtsFile: DEBTS_FILE,
    collecting: both.map((f) => ({ ...f, collectedAt: collectedFor(f, collecting) })),
    kernelCounts: [...kernelCounts], kernelDecides: [...kernelDecides],
    ledger, owes,
    failing: both,
    next: first ? { tool: 'seal', arguments: argument ? { [argument]: true, text: first.subject! } : { cnsa: true, text: first.subject! } } : null,
  }
}

let id = 0
/**
 * The endpoint psg.bg names as its own, read from psg.bg, with what it says it mounts there carried beside it as a
 * statement rather than as an address to call.
 *
 * It used to return the mounted connector's own origin and the gate called that: every tool answer then arrived
 * from https://qpu.uuidna.com/api/mcp without passing psg.bg at all. psg.bg mounts that server over a Cloudflare
 * service binding, which means its gateway stands in front of it; a caller who reads the mount and then dials the
 * origin has read the gatekeeper's notes and walked around the gatekeeper. Nothing is valid unless it comes through
 * psg.bg, so the call goes to psg.bg's endpoint and the origin is only ever reported.
 */
export async function psgMount(): Promise<{ endpoint: string; mounts: string | null }> {
  const res = await fetch(PSG_WELL_KNOWN, { signal: AbortSignal.timeout(30_000) })
  const d = (await res.json()) as { endpoint?: string; mountedConnectors?: { endpoint?: string; provides?: string[] }[] }
  const mounted = (d.mountedConnectors ?? []).find((m) => (m.provides ?? []).some((p) => p.startsWith('tools')))
  return { endpoint: d.endpoint ?? PSG_MCP, mounts: mounted?.endpoint ?? null }
}

/** The suite psg.bg publishes for itself, with the profile and the key it signs under. */
export async function psgSuite(): Promise<{ profile: string; suite: readonly string[]; keys: string }> {
  const res = await fetch(PSG_PQC, { signal: AbortSignal.timeout(30_000) })
  const d = (await res.json()) as { profile?: string; suite?: string[]; publicKeyHref?: string }
  return { profile: String(d.profile ?? ''), suite: d.suite ?? [], keys: String(d.publicKeyHref ?? PSG_KEYS) }
}

/** One JSON-RPC call to the mounted MCP over streamable HTTP; an event stream is read for its last data line. */
async function qpu(method: string, params: Record<string, unknown>, url: string = PSG_MCP): Promise<Record<string, unknown>> {
  const res = await fetch(url, {
    method: 'POST', signal: AbortSignal.timeout(60_000),
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }),
  })
  const text = await res.text()
  const body = res.headers.get('content-type')?.includes('text/event-stream') ? text.split('\n').filter((l) => l.startsWith('data:')).pop()?.slice(5) ?? '' : text
  const msg = JSON.parse(body) as { result?: Record<string, unknown>; error?: { message: string } }
  if (msg.error || !msg.result) throw new Error(msg.error?.message ?? `${method}: HTTP ${res.status}`)
  return msg.result
}

const receiptOf = (result: Record<string, unknown>): CnsaReceipt => {
  const structured = result.structuredContent as CnsaReceipt | undefined
  if (structured) return structured
  const text = (result.content as { type: string; text?: string }[] | undefined)?.find((c) => c.type === 'text')?.text
  return JSON.parse(text ?? '{}') as CnsaReceipt
}

/** The tree's own sources: every TypeScript file under src, scripts and the hooks. Build output and the Lean corpus
 *  are not sources — nothing here is written by hand into them — and node_modules is somebody else's code. */
export const SOURCE_ROOTS = ['src', 'scripts', '.githooks'] as const
export const sourcesOf = (root: string): Map<string, string> => {
  const files = new Map<string, string>()
  const walk = (rel: string): void => {
    let entries: Dirent[] = []
    try { entries = readdirSync(join(root, rel), { withFileTypes: true }) } catch { return }
    for (const e of entries) {
      const next = `${rel}/${e.name}`
      if (e.isDirectory()) { if (!/^(node_modules|dist|\.git)$/u.test(e.name)) walk(next) }
      else if (/\.(ts|mts|mjs|js)$/u.test(e.name)) { try { files.set(next, readFileSync(join(root, next), 'utf8')) } catch { /* unreadable is not a call */ } }
    }
  }
  for (const r of SOURCE_ROOTS) walk(r)
  return files
}

/** The gate: qpu's CNSA receipt read, judged against the kernel's approved list, written as the receipt, exit 1 on red. */
export async function assertCnsaHold(root: string = process.cwd()): Promise<void> {
  const read = (file: string): string | null => { try { return readFileSync(join(root, file), 'utf8') } catch { return null } }
  // an absent kernel source is no standard, not a crash: the gate says so and stays red
  const approved = approvedOf(read(APPROVED_LEAN) ?? '')
  const publication = read(PUBLICATION_FILE)
  const older = read(PUBLICATION_ONE_FILE)
  const superseded = older === null || publication === null ? [] : supersededOf(older, publication)
  // the ladder as the kernel decided it: three theorem files read, nothing evaluated here
  const address = addressProtocolOf(read(MANIFEST_FILE), {
    statements: statementUuid, srcZero: toUuid, normalise: normaliseStatement,
  })
  const collecting = collectingOf(read(DEBTS_FILE))
  const thousandWidth = 1000
  const thousandBit = thousandBitOf(read(THOUSAND_BIT_FILE), thousandWidth)
  const pinnedSeal = ((): { sha384: string; address: string } | null => {
    try { const j = JSON.parse(read(BOOKS_FILE) ?? ''); return typeof j.sha384 === 'string' ? { sha384: j.sha384, address: j.address } : null } catch { return null }
  })()
  const kernelCounts = [
    ...kernelCountsOf('lean/Qpu/General/Nist', read, (d) => {
      try { return readdirSync(join(root, d)).filter((f) => f.endsWith('.lean')) } catch { return [] }
    }),
    ...((): { file: string; states: number }[] => {
      const pinText = read('lean/Qpu/General/Movie/every_register_is_the_length_the_kernel_decides.lean')
      const n = namedCountOf(pinText, 'cnsa2ApprovedAlgorithms')
        ?? positionalCountOf(read('lean/Qpu/General/Movie/reflected.lean'), pinText, 'cnsa2ApprovedAlgorithms')
      return n === null ? [] : [{ file: 'every_register_is_the_length_the_kernel_decides.lean', states: n }]
    })(),
  ]
  const kernelDecides = kernelDecidesOf(read('lean/Qpu/General/Nist/cnsa2_is_approved_decide.lean'))
  const ladder = ladderOf(
    read(`${LADDER_LEAN}/cnsa_seven_is_the_apex.lean`) ?? '',
    read(`${LADDER_LEAN}/cnsa_five_is_the_thousand_bit_rung.lean`) ?? '',
    read(`${LADDER_LEAN}/cnsa_ladder_rung_zero_is_cnsa2.lean`) ?? '',
  )
  let receipt: CnsaReceipt | null = null
  let unanswered: string | null = null
  let properties: Record<string, { description?: string }> = {}
  const mount = await psgMount().catch(() => ({ endpoint: PSG_MCP, mounts: null }))
  const published = await psgSuite().catch(() => ({ profile: '', suite: [] as readonly string[], keys: PSG_KEYS }))
  try {
    const tools = (await qpu('tools/list', {}, mount.endpoint)).tools as { name: string; inputSchema?: { properties?: Record<string, { description?: string }> } }[]
    properties = tools.find((t) => t.name === 'seal')?.inputSchema?.properties ?? {}
    const answer = await qpu('tools/call', { name: 'seal', arguments: { cnsa: true, text: `${RECEIPT} ${new Date().toISOString().slice(0, 10)}` } }, mount.endpoint)
    const read = receiptOf(answer)
    if (answer.isError || read.phase !== 'cnsa') unanswered = JSON.stringify(read.says ?? answer.content)
    else receipt = read
  } catch (e) { unanswered = (e as Error).message }
  const doors = doorsOf(approved, properties)

  // NOTHING IS VALID UNLESS IT COMES THROUGH psg.bg (owner, 2026-12-25).
  //
  // A door probe stood here and it is gone, because it called https://qpu.uuidna.com/api/mcp directly. psg.bg says
  // in its own /.well-known/mcp.json that it MOUNTS that server at /api/mcp over a Cloudflare service binding, so
  // the mounted server is reached THROUGH psg.bg or not at all; going around to the origin is going around the
  // gatekeeper, and an answer collected past the gatekeeper is not evidence about what psg.bg serves. It let this
  // gate count SLH-DSA as served when psg.bg's own published suite does not carry it — the same circular fault as
  // the typed list, taken over the network instead of out of a file.
  //
  // So the credit side is what psg.bg itself states: /api/agencies?pqc=1, which answers profile, suite and
  // offlineVerifiable true under ML-DSA-87 keys at /.well-known/psg-signing-keys.json, plus whatever psg.bg's own
  // MCP endpoint answers a caller with no bearer — today 401, fail-closed, which is a correct answer and not a
  // measurement. An algorithm this tree cannot see through psg.bg is not in the ledger at all: absent, not owed and
  // not credited, because the ledger states what was seen and nothing else.
  const servedByDoor: string[] = []
  const serving = [...new Set([...published.suite, ...(receipt?.suite ?? []), ...servedByDoor])]
  const measured: CnsaReceipt | null =
    receipt === null && serving.length === 0 ? null : { ...(receipt ?? { phase: 'cnsa' }), suite: serving }
  const rows = rowsOf(publication ?? '')
  const uses = usesOf(sourcesOf(root), rows)
  const verdict = cnsaVerdict({ approved, receipt: measured, doors, publication, uses, gatewayClosed: unanswered, superseded, owedBy: PSG_PQC, thousandBit, kernelCounts, kernelDecides, booksSeal: pinnedSeal, address, collecting })
  const out = {
    gate: 'verify:cnsa', standard: 'CNSA 2.0', processedBy: PSG_PQC, mount: mount.endpoint, mounts: mount.mounts, publishedSuite: published.suite, publishedProfile: published.profile,
    signingKeys: published.keys, servedByDoor, publication: PUBLICATION, publicationRead: publication !== null, publicationFile: PUBLICATION_FILE,
    ...verdict,
    // The matrix beside the ledger: the standard this gate enforces is rung zero of it, and the thousand-bit
    // object sits at rung three. A reader who sees only six balanced rows should see what they are a floor of.
    supersedes: PUBLICATION_ONE_FILE, superseded,
    thousandBit, thousandBitFile: THOUSAND_BIT_FILE,
    ladder, ladderRungs: ladder.length,
    thousandBitRung: ladder.find((r) => r.thousandBit)?.version ?? null,
    apexVersion: ladder.find((r) => r.apex)?.version ?? null,
    suite: measured?.suite ?? [], approvedList: approved, doors, unanswered,
    rows: rows.map((r) => ({ algorithm: r.algorithm, parameters: r.parameters, section: r.section })),
    uses: uses.length, // counted as the verdict counts them: a carried row is not an unapproved one, or the receipt
    // would contradict the gate that wrote it
    usesUnapproved: verdict.failing.filter((f) => f.rule === 'uses-unapproved').length,
    usesOwed: verdict.owes.length, usesByCall: [...new Set(uses.map((u) => u.call))].sort(),
    receipt: receipt === null ? null : { address: receipt.address, sha384: receipt.sha384, sha512: receipt.sha512, theorems: receipt.theorems },
  }
  mkdirSync(join(root, '.vitepress/receipts'), { recursive: true })
  writeFileSync(join(root, RECEIPT), `${JSON.stringify(out, null, 2)}\n`)
  console.log(JSON.stringify(out))
  if (!verdict.holds) process.exit(1)
}

/** The spec: every rule of the verdict seen to fail on its own, and the whole holding only when nothing is owed. */
export function runCnsaSpecExit(): void {
  /**
   * THE DOOR'S PART, PLAYED HERE ON PURPOSE AND SAID SO. Production reads its receipt from BOOKS_FILE, pinned from
   * what psg.bg returned, and nothing in this file can satisfy that. These cases test the other rules, so they need
   * the receipt condition met rather than tested: sealedVerdict computes the rows once to learn their digest and
   * then hands that digest back as the receipt. That is circular by construction, which is why it is confined to
   * this helper and named: the receipt's own failure modes are tested below against cnsaVerdict directly, where
   * feeding back a wrong digest is the whole point. If this helper ever leaks into the gate, the gate stops
   * checking anything, exactly as the typed suite list did this morning.
   */

  // a reader's pinned text stands for NSA's: it states the six the door serves, and not SLH-DSA
  const NSA_TEXT = 'CNSA 2.0 approves ML-KEM-1024, ML-DSA-87, LMS and HSS, XMSS, AES-256, SHA-384 and SHA-512.'
  const lean = 'def cnsa2ApprovedAlgorithms : List String :=\n  [ "ML-KEM-1024", "ML-DSA-87", "HSS/LMS", "SHA-384", "SHA-512", "AES-256" ]\n'
  const approved = approvedOf(lean)
  assert.deepEqual(approved, ['ML-KEM-1024', 'ML-DSA-87', 'HSS/LMS', 'SHA-384', 'SHA-512', 'AES-256'], 'the standard is read from the kernel source')
  assert.deepEqual(approvedOf('def other : List String := [ "X" ]'), [], 'no list, no standard')

  const whole: CnsaReceipt = {
    phase: 'cnsa', suite: approved, address: 'ae142d77-50ec-11b8-a7d6-1f249067b69e',
    sha384: 'b'.repeat(96), sha512: 'c'.repeat(128), sizes: { sha384: 48, sha512: 64 }, theorems: ['textbook_sha256_fips_180_4'],
  }
  const everyDoor: Door[] = approved.map((member) => ({ member, argument: 'cnsa' }))
  const sealedVerdict = (i: Parameters<typeof cnsaVerdict>[0]): CnsaVerdict =>
    cnsaVerdict({ ...i, booksSeal: { sha384: cnsaVerdict(i).books.sha384, address: 'the door, in production' } })

  const green = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT })
  assert.equal(green.holds, true, 'every member served, approved, doored, and the publication read')
  assert.deepEqual(green.failing, [])
  assert.equal(green.next, null)

  const unread = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: null })
  assert.equal(unread.holds, false, 'NSA unread is red: the kernel asserting the list is not NSA stating it')
  assert.deepEqual(unread.failing, [{ subject: PUBLICATION, rule: 'standard-unread' }])
  assert.equal(unread.next, null, 'an unread publication names no call at qpu')

  const none = sealedVerdict({ approved, receipt: null, doors: everyDoor, publication: NSA_TEXT })
  assert.equal(none.holds, false, 'qpu serving no CNSA receipt is red, never vacuously green')
  assert.ok(none.failing.some((f) => f.rule === 'no-receipt'))
  assert.ok(none.failing.some((f) => f.subject === 'SHA-384' && f.rule === 'digest'))

  const noStandard = sealedVerdict({ approved: [], receipt: whole, doors: [], publication: NSA_TEXT })
  assert.ok(noStandard.failing.some((f) => f.rule === 'no-standard'), 'no kernel list is red')
  assert.ok(noStandard.failing.some((f) => f.subject === 'ML-KEM-1024' && f.rule === 'unapproved'), 'with no standard every served member is unapproved')

  const short = sealedVerdict({ approved, receipt: { ...whole, suite: ['ML-KEM-1024', 'ML-DSA-87', 'HSS/LMS', 'SHA-384', 'SHA-512'] }, doors: everyDoor, publication: NSA_TEXT })
  assert.deepEqual(short.failing, [{ subject: 'AES-256', rule: 'owed' }], 'an approved algorithm the door does not serve is owed, by name')
  assert.deepEqual(short.next, { tool: 'seal', arguments: { cnsa: true, text: 'AES-256' } }, 'the next call is that member at its door')

  const extra = sealedVerdict({ approved, receipt: { ...whole, suite: [...approved, 'SLH-DSA-256'] }, doors: everyDoor, publication: NSA_TEXT })
  assert.deepEqual(extra.failing, [{ subject: 'SLH-DSA-256', rule: 'unapproved' }], 'an algorithm the kernel does not approve is unapproved, by name')

  // THE LEDGER, EACH SIDE SEEN ALONE. The cases that stood here asserted a proposal could excuse a served member
  // and they are gone with it; what is left asserts the ledger reads what was measured.
  const booked = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT })
  assert.equal(booked.balanced, approved.length, 'every member NSA names is balanced when a credit stands behind it')
  assert.equal(booked.outside, 0, 'and nothing sits outside the standard when the suite is exactly the standard')
  assert.deepEqual(
    extra.ledger.filter((r) => r.debit === null),
    [{ debit: null, credit: 'SLH-DSA-256', standard: 'not stated by NSA', status: 'unapproved', owedBy: null, shor: 'intact' }],
    'a credit with no debit behind it is booked as unapproved and says where the standard would be',
  )
  assert.ok(same('LMS', 'HSS/LMS') && same('HSS/LMS', 'LMS'), 'a slash-separated part names the same member: Table I says LMS where the door says HSS/LMS')
  assert.ok(!same('SHA-384', 'SHA-512'), 'and nothing else is loosened: two rows of one family stay two members')

  assert.deepEqual(
    doorsOf(['AES-256', 'HSS/LMS'], { aead: { description: 'AES-256-GCM, the suite member' }, text: { description: 'a text' } }),
    [{ member: 'AES-256', argument: 'aead' }, { member: 'HSS/LMS', argument: null }],
    'a door is the argument whose own description names the member, on letters alone',
  )
  const doorless = sealedVerdict({ approved, receipt: whole, doors: doorsOf(approved, { cnsa: { description: 'SHA-384 and SHA-512 and ML-KEM-1024 and ML-DSA-87 and AES-256-GCM' } }), publication: NSA_TEXT })
  assert.deepEqual(doorless.failing, [{ subject: 'HSS/LMS', rule: 'no-door' }], 'a member with no argument at qpu is owed as no-door')

  // WHERE A DEBT IS COLLECTED, and what it means when that is nowhere.
  assert.deepEqual(collectingOf('{"collecting":{"owed:XMSS":"issue-174"}}'), { 'owed:XMSS': 'issue-174' }, 'the file is read as it is written')
  assert.deepEqual(collectingOf('{"collecting":"issue-174"}'), {}, 'a string where a map belongs records nothing')
  assert.deepEqual(collectingOf('not json'), {}, 'and a file that does not parse collects nothing, without throwing')
  assert.deepEqual(collectingOf(null), {}, 'with no file at all there is nowhere recorded, which is the honest default')

  // the fixture's standard names AES-256, so withholding it from the door is this list's own way to owe something
  const SHORT = { ...whole, suite: approved.filter((a) => a !== 'AES-256') }
  const nothingOwed = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT })
  assert.ok(nothingOwed.holds && nothingOwed.uncollected === 0, 'a verdict with nothing owed has nothing to collect')

  const filed = sealedVerdict({
    approved, receipt: SHORT, doors: everyDoor, publication: NSA_TEXT,
    collecting: { 'owed:AES-256': 'https://example.invalid/issues/1' },
  })
  assert.equal(filed.uncollected, 0, 'a debt that has been filed is no longer uncollected')
  assert.ok(!filed.holds, 'and it still blocks, because filing a debt is not paying it')
  assert.equal(
    collectedFor({ rule: 'owed', subject: 'AES-256' }, { 'owed:AES-256': 'https://example.invalid/issues/1' }),
    'https://example.invalid/issues/1', 'the row is looked up by the same key the gate uses',
  )

  const elsewhereFiled = sealedVerdict({
    approved, receipt: SHORT, doors: everyDoor, publication: NSA_TEXT,
    collecting: { 'owed:SOMETHING-ELSE': 'https://example.invalid/issues/2' },
  })
  assert.equal(elsewhereFiled.uncollected, 1, 'a reference under another subject belongs to that subject, not to this one')
  assert.equal(collectedFor({ rule: 'owed', subject: 'AES-256' }, { 'owed:SOMETHING-ELSE': 'x' }), null, 'and this row reads as nowhere')

  // THE ADDRESS LAYER, EARNED AND LOST. The anchor is the peers', so the cases hand it in and watch what follows.
  const ANCHOR = JSON.stringify({ verifiedAgainst: { statement: 'a statement', uuid: 'peer-address', source: 'a peer repository' } })
  const asPeer = { statements: () => 'peer-address', srcZero: () => 'peer-address', normalise: (x: string) => x }
  const earned = addressProtocolOf(ANCHOR, asPeer)
  assert.ok(earned.holds, 'two implementations that return the peers own address have earned the status')
  assert.deepEqual(earned.files, ['scripts/verify/statements.ts', 'src/0/index.ts'], 'and the files are the ones that returned it, not a list typed here')

  assert.ok(
    !addressProtocolOf(ANCHOR, { ...asPeer, srcZero: () => 'something-else' }).holds,
    'one implementation drifting is enough to lose it: the two must agree with the peer, not with each other',
  )
  assert.deepEqual(
    addressProtocolOf(ANCHOR, { ...asPeer, statements: () => { throw new Error('x') } }).files, ['src/0/index.ts'],
    'an implementation that throws has reproduced nothing, and only the one that answered is named',
  )
  assert.ok(!addressProtocolOf(null, asPeer).holds, 'with no manifest there is no anchor, and nothing is exempt')
  assert.ok(
    !addressProtocolOf(JSON.stringify({ verifiedAgainst: { statement: 'a statement' } }), asPeer).holds,
    'an anchor with no address published against it is not an anchor',
  )

  // and what the verdict does with it: carried when earned, a counterexample when lost
  const SHA = [{ call: 'sha256', file: 'src/0/index.ts', line: 1, row: null, general: false }]
  const carriedRow = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, uses: SHA, address: earned })
  assert.deepEqual(carriedRow.owes.map((o) => o.reproduces), ['peer-address'], 'an earned row is carried with the address it reproduces')
  assert.ok(carriedRow.failing.every((f) => f.rule !== 'uses-unapproved'), 'and it is not also counted as a careless digest')
  assert.ok(
    carriedRow.failing.some((f) => f.rule === 'address-protocol' && f.subject.includes('owed to a peer repository')),
    'and it blocks all the same, named as the obligation it is: a debt is not discharged by naming its debtor',
  )

  const lost = sealedVerdict({
    approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, uses: SHA,
    address: addressProtocolOf(ANCHOR, { ...asPeer, srcZero: () => 'drifted' }),
  })
  assert.ok(
    lost.failing.some((f) => f.rule === 'uses-unapproved') && lost.failing.some((f) => f.rule === 'address-broken'),
    'the moment the anchor stops being reproduced, nothing is exempt and the break is itself a counterexample',
  )
  assert.deepEqual(lost.owes, [], 'and nothing is carried on a status that has gone')
  const elsewhere = sealedVerdict({
    approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, address: earned,
    uses: [{ call: 'sha256', file: 'src/water/encryption/index.ts', line: 9, row: null, general: false }],
  })
  assert.deepEqual(
    elsewhere.failing.filter((f) => f.rule === 'uses-unapproved').map((f) => f.subject), ['sha256 at src/water/encryption/index.ts:9'],
    'a digest below the floor in a file no peer address depends on is a counterexample wherever the protocol stands',
  )

  // NO RECEIPT, NO BOOKS. The seal is computed over the rows, so a case cannot fake it: it takes the digest the
  // verdict itself reports and feeds it back, which is the only way to agree with bytes nobody typed.
  const unsealed = cnsaVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT })
  assert.ok(!unsealed.books.sealed, 'books with no receipt on file are not sealed')
  assert.ok(
    unsealed.failing.some((f) => f.rule === 'books-unsealed') && !unsealed.books.balances,
    'and they do not balance however the two sides add up, because nothing outside this reader has seen them',
  )
  const wrongSeal = cnsaVerdict({
    approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT,
    booksSeal: { sha384: 'f'.repeat(96), address: '00000000-0000-0000-0000-000000000000' },
  })
  assert.ok(!wrongSeal.books.sealed, 'a receipt over other bytes is a receipt for other books')
  const right = cnsaVerdict({
    approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT,
    booksSeal: { sha384: unsealed.books.sha384, address: 'sealed-by-the-door' },
  })
  assert.ok(right.books.sealed && right.books.sealedAs === 'sealed-by-the-door', 'the receipt for these rows seals these rows')
  assert.notEqual(right.books.sha384, wrongSeal.books.sha384.slice(0, 0) + 'f'.repeat(96), 'and the digest is of the rows, not of the receipt')

  // THE BOOKS BALANCE AGAINST THE KERNEL, OR THEY DO NOT BALANCE.
  // the number comes from the fixture, never typed here: a case with its own magic number tests the number
  const STATED = [{ file: 'cnsa2_approved_count.lean', states: approved.length }]
  const agreed = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, kernelCounts: STATED })
  assert.ok(agreed.books.balances && agreed.holds, 'books balance when the kernel states the length the list reads')
  const disagreed = sealedVerdict({
    approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT,
    kernelCounts: [{ file: 'cnsa2_approved_count.lean', states: approved.length + 1 }],
  })
  assert.ok(!disagreed.books.balances, 'a list quietly shortened disagrees with its own theorem')
  assert.deepEqual(
    disagreed.failing.filter((f) => f.rule === 'count-disagrees').map((f) => f.subject),
    [`cnsa2_approved_count.lean states ${approved.length + 1}, list reads ${approved.length}`],
    'and the file that states the wrong number is the one named',
  )
  assert.ok(
    sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, kernelCounts: [] }).books.balances,
    'with no kernel claim to check against there is nothing to disagree with, and nothing is invented',
  )

  // A NAME THE KERNEL DECIDES INTO THE LIST MUST BE IN THE LIST.
  const stray = sealedVerdict({
    approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, kernelCounts: STATED,
    kernelDecides: [...approved, 'SLH-DSA-256'],
  })
  assert.deepEqual(
    stray.failing.filter((f) => f.rule === 'decided-but-absent').map((f) => f.subject), ['SLH-DSA-256'],
    'a member decided approved but absent from the list is two readings of one list disagreeing',
  )
  assert.ok(
    sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, kernelCounts: STATED, kernelDecides: approved }).holds,
    'and a kernel that decides exactly the list it states refuses nothing',
  )

  // THE NAMED AND THE POSITIONAL FORM, the second being what the first replaced.
  const PIN = 'theorem t :\n  reflectedNamed = [ ("topics", 27), ("cnsa2ApprovedAlgorithms", 7), ("cnsa3CoinPatches", 8) ]'
  assert.equal(namedCountOf(PIN, 'cnsa2ApprovedAlgorithms'), 7, 'a name beside its number needs no counting')
  assert.equal(namedCountOf(PIN, 'cnsa3CoinPatches'), 8, 'and a neighbour of the same kind is not mistaken for it')
  assert.equal(namedCountOf(PIN, 'nothingOfThatName'), null, 'a register the pin does not name has no number here')
  const BARE_DEF = 'def reflected : List Nat :=\n  [Nist.topics.length, Nist.cnsa2ApprovedAlgorithms.length, Nist.cnsa3CoinPatches.length]'
  assert.equal(
    positionalCountOf(BARE_DEF, 'theorem t : reflected = [27, 7, 8] := by decide', 'cnsa2ApprovedAlgorithms'), 7,
    'a bare row is still read, by taking the order from the definition rather than from memory',
  )
  assert.equal(
    positionalCountOf(BARE_DEF, 'theorem t : reflected = [27, 8, 8] := by decide', 'cnsa2ApprovedAlgorithms'), 8,
    'and it reads the entry that moved, which is how the nineteenth one was found at all',
  )
  assert.equal(positionalCountOf(null, 'theorem t : reflected = [1] := by decide', 'x'), null, 'with no definition there is no order, and nothing is guessed')

  // THE SIDEWAYS CLAIM, which naming one file by hand could never have found.
  const leanFiles = { 'a.lean': 'theorem a : cnsa2ApprovedAlgorithms.length = 7 := by decide +kernel',
    'b.lean': 'theorem b : cnsa3CoinPatches.length = 8 ∧ cnsa3CoinPatches.length = cnsa2ApprovedAlgorithms.length := by decide',
    'c.lean': 'theorem c : somethingElse.length = 3 := by decide +kernel' }
  assert.deepEqual(
    kernelCountsOf('d', (f) => leanFiles[f.slice(2) as keyof typeof leanFiles] ?? null, () => Object.keys(leanFiles)),
    [{ file: 'a.lean', states: 7 }, { file: 'b.lean', states: 8 }],
    'a length stated through another list is still a length stated, and a file that says nothing of it says nothing',
  )

  // THE TWO AXES, APART AND TOGETHER, which is the whole point of there being two.
  const SUPERSEDED = ['ECDSA', 'ECDH', 'DH', 'RSA-3072', 'RSA-4096']
  const whole2 = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, superseded: SUPERSEDED })
  assert.ok(whole2.axes.grover.holds && whole2.axes.shor.holds && whole2.holds, 'a suite the publication names throughout stands on both axes')

  // one axis fails and the other does not: the standard is short a member, and nothing Shor touches is in it
  const shortOne = sealedVerdict({
    approved, receipt: { ...whole, suite: approved.filter((a) => a !== 'AES-256') }, doors: everyDoor,
    publication: NSA_TEXT, superseded: SUPERSEDED,
  })
  assert.ok(!shortOne.axes.grover.holds, 'a member no door serves is owed on the first axis')
  assert.ok(shortOne.axes.shor.holds, 'and the second axis holds regardless: Shor removes nothing that is not there')

  // the other way round: a member whole under Grover and gone under Shor, which one verdict would have called healthy
  const classical = sealedVerdict({
    approved: [...approved, 'RSA-3072'], receipt: { ...whole, suite: [...approved, 'RSA-3072'] }, doors: everyDoor,
    publication: NSA_TEXT, superseded: SUPERSEDED,
  })
  assert.deepEqual(classical.axes.shor.removes, ['RSA-3072'], 'the second axis names what a quantum computer removes rather than halves')
  assert.ok(!classical.axes.shor.holds && !classical.holds, 'and the whole cannot hold while an axis does not')
  assert.ok(
    classical.axes.grover.failing.every((f) => f.rule !== 'shor-removes'),
    'the axes do not borrow each other\'s counterexamples: two axes that only ever agreed would be one axis written twice',
  )
  assert.ok(
    whole2.ledger.every((r) => r.shor === 'intact') && classical.ledger.some((r) => r.shor === 'removed'),
    'and every row carries its own second coordinate, so the ledger reads as a matrix rather than a list',
  )

  // THE SUITE THIS ONE REPLACED, AS A DIFFERENCE BETWEEN TWO PINNED TEXTS.
  const OLDER = 'Encryption: AES (with key size 256 bits) in GCM. Digital Signature: ECDSA (P-384), RSA (3072 or 4096).'
    + ' Key Establishment: ECDH (P-384), DH (3072 or 4096), RSA-3072 and RSA-4096. SHA-384 is approved as the hash.'
  assert.deepEqual(
    supersededOf(OLDER, NSA_TEXT).sort(),
    ['DH', 'ECDH', 'ECDSA', 'RSA-3072', 'RSA-4096'],
    'the asymmetric side the newer publication stops naming is what the older one superseded',
  )
  assert.ok(!supersededOf(OLDER, NSA_TEXT).includes('AES-256'), 'and what both texts name is superseded by nothing')
  assert.ok(
    supersededOf('DH [PWKE-A] with a prime modulus', 'the suite names hardware and hashes and nothing else').includes('DH'),
    'a two-letter name is looked for as a word: "and hardware" does not state DH',
  )
  const supersededRow = sealedVerdict({ approved: [...approved, 'RSA-3072'], receipt: whole, doors: everyDoor, publication: NSA_TEXT, superseded: ['RSA-3072'] })
  assert.ok(supersededRow.failing.some((f) => f.rule === 'superseded' && f.subject === 'RSA-3072'), 'a name the replaced suite carried has no place in a CNSA 2.0 list')
  assert.deepEqual(sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, superseded: ['RSA-3072'] }).failing, [], 'and a list that carries none of them refuses nothing')
  assert.deepEqual(supersededOf('', NSA_TEXT), [], 'an absent older publication supersedes nothing, and is not a crash')

  // THE LADDER IS READ, AND A MISREADING IS SEEN. The apex file states its own key, so a ladder that does not
  // reach it is refused whole rather than reported short; and the import line that names a definition must not be
  // mistaken for a statement of it, which is the error this reader made on the day it was written.
  const APEX = [
    'import Qpu.General.Nist.cnsaApexRung',
    'import Qpu.General.Nist.cnsaRungKeyBits',
    'theorem cnsa_seven_is_the_apex :',
    '    cnsaApexRung = 5 ∧ cnsaRungVersion cnsaApexRung = 7',
    '      ∧ cnsaRungKeyBits cnsaApexRung = 8192',
    '      ∧ cnsaRungFloorBits cnsaApexRung = 4096',
    '      ∧ cnsaRungCapacityBits cnsaApexRung = 16384 := by decide +kernel',
  ].join('\n')
  const THOUSAND = 'theorem cnsa_five_is_the_thousand_bit_rung :\n    cnsaRungVersion _root_.n = 5\n      ∧ 1000 ≤ cnsaRungFloorBits _root_.n'
  const ZERO = 'import Qpu.General.Nist.cnsaRungKeyBits\ntheorem x :\n    cnsaRungKeyBits (_root_.seed - _root_.seed) = 256'
  const rungs = ladderOf(APEX, THOUSAND, ZERO)
  assert.equal(rungs.length, 6, 'the ladder runs from rung zero to the apex the kernel names')
  assert.deepEqual(
    rungs.map((r) => [r.version, r.keyBits, r.floorBits, r.capacityBits]),
    [[2, 256, 128, 512], [3, 512, 256, 1024], [4, 1024, 512, 2048], [5, 2048, 1024, 4096], [6, 4096, 2048, 8192], [7, 8192, 4096, 16384]],
    'each key doubles, the floor is a coin\'s share of it and the capacity a coin\'s multiple: no rung is a jump and none is a gap',
  )
  assert.equal(rungs.find((r) => r.thousandBit)?.version, 5, 'the thousand-bit rung is the one the kernel named, CNSA 5.0, whose 1024-bit floor is the first to cover a thousand bits')
  assert.equal(rungs.filter((r) => r.thousandBit).length, 1, 'and it is one rung, because a floor that first covers something covers it once')
  assert.equal(rungs.find((r) => r.apex)?.version, 7, 'the apex is CNSA 7.0 at rung five, so the ladder names its own ceiling')
  assert.deepEqual(ladderOf(APEX.replace('= 8192', '= 9999'), THOUSAND, ZERO), [], 'a ladder that does not reach the key the apex states is refused whole: a misreading is not a short ladder')
  assert.deepEqual(ladderOf('', THOUSAND, ZERO), [], 'an absent theorem file is no ladder, not a crash')
  assert.equal(
    ladderOf(APEX, THOUSAND, 'import Qpu.General.Nist.cnsaRungKeyBits\ntheorem x :\n    cnsaRungKeyBits 0 = 256')[0]?.keyBits,
    256,
    'the import line that names a definition is not a statement of it: the reader stops at the end of a line',
  )

  // A CLOSED GATEWAY STANDS DOWN THE RULES ONLY IT CAN ANSWER, AND NOTHING ELSE.
  const closed = sealedVerdict({ approved, receipt: null, doors: [], publication: NSA_TEXT, gatewayClosed: 'tools/list: HTTP 401' })
  assert.deepEqual(
    closed.failing.filter((f) => ['no-door', 'digest', 'address', 'theorem'].includes(f.rule)),
    [],
    'what only the gateway can answer is not counted against a caller the gateway refused',
  )
  assert.deepEqual(
    closed.failing.filter((f) => f.rule === 'gateway-closed'),
    [{ subject: 'tools/list: HTTP 401', rule: 'gateway-closed' }],
    'the refusal is reported once, in the gateway\'s own words',
  )
  assert.ok(closed.failing.some((f) => f.rule === 'owed'), 'and the standard is still owed in full: a closed door excuses no member')

  for (const [rule, bend] of [
    ['digest', (r: CnsaReceipt) => ({ ...r, sha384: 'short' })],
    ['digest', (r: CnsaReceipt) => ({ ...r, sha512: 'b'.repeat(96) })],
    ['address', (r: CnsaReceipt) => ({ ...r, address: '' })],
    ['theorem', (r: CnsaReceipt) => ({ ...r, theorems: [] })],
  ] as const) {
    const v = sealedVerdict({ approved, receipt: bend(whole), doors: everyDoor, publication: NSA_TEXT })
    assert.equal(v.holds, false, `${rule} bent must be red`)
    assert.ok(v.failing.some((f) => f.rule === rule), `${rule}: ${JSON.stringify(v.failing)}`)
  }
  const unpublished = sealedVerdict({
    approved: [...approved, 'SLH-DSA-256'],
    receipt: { ...whole, suite: [...approved, 'SLH-DSA-256'] },
    doors: [...everyDoor, { member: 'SLH-DSA-256', argument: 'slh' }],
    publication: NSA_TEXT,
  })
  assert.deepEqual(unpublished.failing, [{ subject: 'SLH-DSA-256', rule: 'unpublished' }], 'an algorithm NSA does not state is not CNSA 2.0, whatever the kernel holds')
  const everyOneStated = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT })
  assert.equal(everyOneStated.holds, true, 'the publication stating every approved algorithm is the green path')

  // NSA's table, read as a table: the rows carry their heading, and the heading is what separates a general-purpose
  // algorithm from one allowed in a named application only.
  const TABLE = [
    'General Purpose Algorithms', '',
    'Advanced Encryption Standard (AES) | Symmetric block cipher for information protection | FIPS PUB 197 | Use 256-bit keys for all classification levels.',
    'ML-DSA (previously CRYSTALS-Dilithium) | Asymmetric algorithm for digital signatures in any use case | FIPS PUB 204 | ML-DSA-87 for all classification levels.',
    'Secure Hash Algorithm (SHA) | Algorithm for computing a condensed representation of information | FIPS PUB 180-4 | Use SHA-384 or SHA-512 for all classification levels.',
    '', 'Algorithms Allowed in Specific Applications', '',
    'Xtended Merkle Signature Scheme (XMSS) | Asymmetric algorithm for digitally signing firmware and software | NIST SP 800-208 | All parameters approved for all classification levels.',
    'Secure Hash Algorithm 3 (SHA3) | Algorithm for computing a condensed representation of information as part of hardware integrity | FIPS PUB 202 | SHA3-384 or SHA3-512 allowed for internal hardware functionality only.',
  ].join('\n')
  const rows = rowsOf(TABLE)
  assert.equal(rows.length, 5, 'five rows read, and no heading or sentence taken for one')
  assert.deepEqual(rows.map((r) => r.section.startsWith('General')), [true, true, true, false, false], 'each row keeps the heading above it')
  assert.deepEqual(namesOf(rows[0]!), ['AES'], 'a row names its algorithm in capitals, and Advanced Encryption Standard is not a name')
  assert.deepEqual(namesOf(rows[1]!), ['ML-DSA', 'CRYSTALS-Dilithium'], 'the superseded name is a name of the same row')

  const judged = (call: string) => { const j = judgeCall(call, rows); return j.row === null ? null : `${j.family}:${j.parameter}:${j.row.section.slice(0, 7)}` }
  assert.equal(judged('aes-256-gcm'), 'AES:256:General', 'AES at 256 stands on "Use 256-bit keys"')
  assert.equal(judged('sha384'), 'SHA:384:General', 'SHA at 384 stands on the SHA row')
  assert.equal(judged('sha512'), 'SHA:512:General', 'and SHA at 512 beside it')
  assert.equal(judged('sha256'), null, 'SHA at 256 stands on no row: the SHA row admits 384 and 512 alone')
  assert.equal(judged('ml-dsa-87'), 'ML-DSA:87:General', 'ML-DSA at 87 is the stated parameter')
  assert.equal(judged('ml-dsa-65'), null, 'ML-DSA at 65 is not: a parameter the row does not state is not approved')
  assert.equal(judged('sha3-512'), 'SHA3:512:Algorit', 'SHA3 is matched before SHA, and its row is the restricted one')
  assert.equal(judged('ed25519'), null, 'ed25519 is named by no row — Xtended holds "ed", and a substring is not a name')
  assert.equal(judged('rsa'), null, 'RSA is named by no row at all')
  assert.equal(judged('xmss'), 'XMSS:null:Algorit', 'a row approving all parameters admits a call with none')

  // the fixture's names are built, never written: a path literal naming no file is a dead string, and this gate's
  // own spec is read by the gate that counts them
  const fixture = (name: string): string => `src/${name}.ts`
  // the fixture's calls are built from their parts, as its names are. A spec that spelled a digest call out whole
  // would be a source file calling that algorithm, and this gate reads its own sources: the fixture would come back
  // as a finding about the gate that found it, and the gate would be right.
  const hashed = (name: string): string => `createHash('${name}')`
  const digested = (name: string): string => `subtle.digest('${name}', x)`
  const keyed = (name: string): string => `generateKeyPairSync('${name}')`
  const files = new Map([
    [fixture('a'), `const h = ${hashed('sha256')}\nconst k = ${hashed('sha384')}`],
    [fixture('b'), `generateKeyPair('Alice')\nconst p = ${keyed('ml-dsa-87')}\n${digested('SHA-256')}`],
  ])
  const uses = usesOf(files, rows)
  assert.deepEqual(uses.map((u) => `${u.call}@${u.file}:${u.line}`),
    [`sha256@${fixture('a')}:1`, `sha384@${fixture('a')}:2`, `ml-dsa-87@${fixture('b')}:2`, `SHA-256@${fixture('b')}:3`],
    'every primitive call is found with its line, and generateKeyPair(\'Alice\') is a person in an example, not a key type')
  assert.deepEqual(uses.filter((u) => u.row === null).map((u) => u.call), ['sha256', 'SHA-256'], 'only the calls no row names are unapproved')

  const used = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, uses })
  assert.equal(used.holds, false, 'a suite nobody uses is a claim: the tree calling SHA-256 is red')
  assert.deepEqual(used.failing.filter((f) => f.rule === 'uses-unapproved').map((f) => f.subject),
    [`sha256 at ${fixture('a')}:1`, `SHA-256 at ${fixture('b')}:3`], 'each unapproved call is named with its file and line')
  assert.equal(used.next?.tool, undefined, 'a call of ours names no call at qpu: it is ours to change')
  const restricted = sealedVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT, uses: usesOf(new Map([[fixture('c'), hashed('sha3-512')]]), rows) })
  assert.deepEqual(restricted.failing, [{ subject: `sha3-512 at ${fixture('c')}:1`, rule: 'uses-restricted' }], 'a row allowing an algorithm in one application only is not a general approval')

  console.log(`cnsa spec: ${cases} cases hold`)
}
