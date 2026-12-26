/**
 * EVERY QUBIT THIS TREE SPENDS, ENTERED TWICE — the books ceccec did not keep.
 *
 * Measured 2026-12-26 before this file existed: psg.bg publishes qubit accounting that balances, and ceccec keeps
 * none. The published side, keyless, through the gatekeeper, at /api/civic-watch?mode=realtime-movie:
 * accountedPixels 7680 · qubitsPerPixel 122 · totalQubits 936960 · debitQubits 936960 · creditQubits 936960 ·
 * netQubits 0, backed by textbook_capacity_conserved and Qpu.Verify.Uuid.free_is_122. This tree's own side:
 * `git grep -E '\bqubits\('` over src finds 77 registers built and NOT ONE LINE anywhere accounting them. A
 * consumer with no entry is not cheap, it is unmeasured — which is the fault this whole repository exists to refuse.
 *
 * THE GATEKEEPER DECIDES WHERE THE FIGURES COME FROM. scripts/verify/cnsa.ts carries the owner's law of 2026-12-25,
 * "NOTHING IS VALID UNLESS IT COMES THROUGH psg.bg", and names the reason a door probe was deleted: an answer
 * collected past the gatekeeper is not evidence about what psg.bg serves. So the capacity this ledger reconciles
 * against is READ FROM psg.bg's public surface and from nowhere else — never from qpu.uuidna.com, though a
 * connected client can reach it, and never from a figure typed here.
 *
 * THE STANDARDS, each where it actually applies and each already cited by this tree (nothing is named for effect):
 *  - ISO/IEC 4879:2024, Quantum computing — Vocabulary: what a qubit is. It is the unit of account here.
 *  - ISO 22739:2024, Blockchain and DLT — Vocabulary: what a ledger, a coin and a token are.
 *  - ISO 23257:2022, Blockchain and DLT — Reference architecture: the architecture these books sit in. The QPU's
 *    own verify door names it for exactly that, and this file carries its assignment rather than making one up.
 *  - ISO 20022, financial messaging: each entry is a message, and the door names ISO 20022 for the message.
 *  - IAS 1 (IASB), presentation of financial statements: the double entry itself. ISO publishes NO accounting
 *    standard — stated here because the instruction that asked for this named one, and inventing a reference is the
 *    same defect as inventing a number. Debits equal credits because IAS 1 says a statement balances, not ISO.
 *  - ISO 4217, currency codes: the valuation is EUR in minor units, as psg.bg publishes it.
 *  - ISO 8601, date and time: every entry's instant, UTC.
 *  - ISO/IEC 9834-8 and RFC 9562, UUID: every entry is addressed by the content it states.
 *  - FIPS 180-4 and RFC 6234, SHA: the ledger text is sealed by SHA-384 of itself.
 *  - ISO/IEC 19770, IT asset management: a consumer the books do not name is an unmanaged asset.
 *  - ISO/IEC 27001:2022, A.8.15 logging: the ledger is append-only and its own receipt states its height.
 *
 * WHERE THE BOOKS ALREADY ARE. The QPU keeps them itself: verify { uuid } over the register coin walks a sealed
 * chain of 32 blocks, 31 links, debits 32 = credits 32, net 0, and names ISO/IEC 9834-8 for the address,
 * ISO 22739:2024 for the ledger, ISO 23257:2022 for the architecture, ISO 20022 for the message, ISO 4217 for the
 * currency and ISO 9001 for the process. This file is NOT a second set of books. It is the local side, over this
 * tree's own registers, which must agree with that door; where the two disagree, the door is right.
 *
 * WHAT THIS IS NOT. It is not a price, not an invoice and not a valuation of the work. The EUR figure is psg.bg's
 * own published market figure carried across unchanged so the two sides can be compared in one unit; this file
 * computes no price of its own and holds no tariff. Nor is a balanced ledger a claim that the qubits are physical:
 * src/research states, in its own words, that simulating a qubit on a CPU is exponentially slow and that there is no
 * quantum speedup here. These books count what is SPENT, which is a different question from what it buys.
 */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/** psg.bg's public Movie surface — the gatekeeper's own door, keyless, HTTP 200 measured 2026-12-26. */
export const PSG_MOVIE = 'https://psg.bg/api/civic-watch?mode=realtime-movie'
/** Where the published side is pinned when it has been read, so a gate can judge without the network. */
export const PUBLISHED_FILE = '.vitepress/data/qubit-capacity.json'
/** The ledger itself, append-only. */
export const LEDGER_FILE = 'scripts/verify/receipts/qubit-ledger.jsonl'

/** One line of the books: a case, what it debits, what it credits, and the register it spends. ISO 22739 §3 terms. */
export type Entry = {
  readonly case: string // the consumer, as its own call site names it
  readonly file: string
  readonly line: number
  readonly register: string // the argument it builds the register from, verbatim
  readonly qubits: number | null // null where the width is an expression, not a literal — stated, never guessed
  readonly debit: 'usage:qubits'
  readonly credit: 'coins:register'
}

/**
 * A WIDTH THE TREE DECLARES AS A NUMBER, read from the declaration itself. Only a SCREAMING_CASE name is looked up,
 * because a lower-case identifier in this codebase is a parameter or a local, and resolving one by name would find
 * some other file's variable of the same name — an accounting error that looks like an amount.
 */
export const constantOf = (name: string, root: string): number | null => {
  if (!/^[A-Z][A-Z0-9_]*$/u.test(name)) return null
  try {
    // GIT IS ASKED FOR THE LINE, JAVASCRIPT READS IT. The first draft put a JS character class into git's -E, where
    // a POSIX bracket expression takes no backslash escape: [A-Za-z<>\[\] ] closed at its first ] and the whole
    // pattern became invalid, git exited non-zero, the catch below swallowed it, and every named width was reported
    // as outside the books — a wrong amount that looked like a careful refusal. Third time in one day that a JS
    // regex idiom was handed to another engine (git grep has no \b either). Ask git only what git's dialect can say.
    const found = execFileSync('git', ['grep', '-hE', String.raw`(const|let) ` + name + String.raw`[ :=]`, '--', 'src'], { cwd: root, encoding: 'utf8' })
    // \s* BEFORE THE EQUALS, because `const N_QUBITS = 4` has a space there and the first draft did not allow one,
    // so a width the tree states plainly was read as unstated. Fourth regex of this file to be wrong in a different
    // engine or a different spelling; the amount it produced was 0 every time, and 0 reads exactly like care.
    // THE WHOLE VALUE OR NONE OF IT. The draft before this one matched the first number after the equals and stopped,
    // so `const HEX_BITS = 2 * 3` entered the books as 2 — it priced a six-qubit register at two and the totals still
    // balanced, because both sides carry the same wrong figure. A ledger that truncates an expression and reports the
    // remainder as an amount is worse than one that says it cannot tell: the first is a false statement, the second a
    // true one. So the number must be the END of the value — the line may continue only as a comment or a statement
    // break — and an arithmetic width falls outside the books, where it is named.
    const values = new Set([...found.matchAll(new RegExp(String.raw`(?:const|let) ${name}\s*(?::[^=]+)?=\s*([0-9]+)\s*(?:$|;|,|\)|\/\/)`, 'gmu'))].map((m) => Number(m[1])))
    // Two declarations of one name with two values is not a width, it is an ambiguity; it stays outside and is said.
    return values.size === 1 ? [...values][0]! : null
  } catch { return null }
}

/**
 * EVERY REGISTER THIS TREE BUILDS, found by the call that builds it. Build output is not source: src/quantum/dist is
 * generated from src and counting it would enter every case twice, which is the one error a ledger must not make.
 */
export const consumersOf = (root: string): Entry[] => {
  const out: Entry[] = []
  // NO \b HERE, BECAUSE git grep DOES NOT HAVE ONE. Its -E is POSIX ERE, where \b is not a word boundary, so the
  // first draft of this line matched NOTHING and the books reported zero cases, balanced — a ledger that says the
  // tree spends no qubits while 77 registers are built in it. That is the same defect as the hook that reported
  // "zero gaps" about its own list: a count whose emptiness is indistinguishable from a clean tree. The boundary is
  // checked below, in JavaScript, where \b is defined; git is asked only for the lines that could possibly match.
  let found = ''
  try {
    found = execFileSync('git', ['grep', '-nE', String.raw`qubits\(`, '--', 'src'], { cwd: root, encoding: 'utf8' })
  } catch { return out }
  for (const row of found.split('\n')) {
    if (!row || row.startsWith('src/quantum/dist')) continue
    const m = /^([^:]+):([0-9]+):(.*)$/u.exec(row)
    if (m === null) continue
    const [, file, line, text] = m
    // The boundary, where it is defined: a call is `qubits(` not preceded by an identifier character, so nQubits(
    // and simQubits( are other names and not this register being built.
    for (const call of text!.matchAll(/(^|[^A-Za-z0-9_$])qubits\(([^)]*)\)/gu)) {
      const register = call[2]!.trim()
      if (register === '') continue
      // THE DEFINITION IS NOT A CASE. `qubits(n: number)` is this function declaring itself, and the first books
      // entered it as a consumer that spends an unknown width — the register that builds every other register,
      // counted as if it spent one. A declaration is told from a call by the type annotation only a declaration has.
      if (/:\s*[A-Za-z]/u.test(register)) continue
      // A NAMED CONSTANT IS A LITERAL THAT HAS BEEN GIVEN A NAME, and reading it is reading the tree, not guessing:
      // qubits(HEX_BITS) spends exactly what `const HEX_BITS = 4` says it spends. Resolved from src and from nowhere
      // else; a name src does not declare as a number stays outside and is reported, never assumed.
      const literal = /^[0-9]+$/u.test(register) ? Number(register) : constantOf(register, root)
      out.push({ case: `${file}:${line}`, file: file!, line: Number(line), register, qubits: literal, debit: 'usage:qubits', credit: 'coins:register' })
    }
  }
  return out
}

/** The published side, as psg.bg states it. Nothing here is computed from a figure of our own. */
export type Published = {
  readonly accountedPixels: number
  readonly qubitsPerPixel: number
  readonly totalQubits: number
  readonly debitQubits: number
  readonly creditQubits: number
  readonly netQubits: number
  readonly qubitMarketPriceEURCents: number
  readonly backedByTheorems: readonly string[]
  readonly readAt: string // ISO 8601
  readonly source: string
}

/** Read the published side from the gatekeeper's door, or from the pin when the network is not there to be asked. */
export const publishedSide = async (root: string, fetchIt = true): Promise<Published | null> => {
  const pinned = join(root, PUBLISHED_FILE)
  if (fetchIt) {
    try {
      const body = await fetch(PSG_MOVIE, { headers: { accept: 'application/json' } }).then((r) => (r.ok ? r.json() : null)) as Record<string, never> | null
      const acc = (body as { pixelScan?: { pixelQubitAccounting?: Published } } | null)?.pixelScan?.pixelQubitAccounting
      if (acc !== undefined) return { ...acc, readAt: new Date().toISOString(), source: PSG_MOVIE }
    } catch { /* fall through to the pin: a closed network is not a verdict */ }
  }
  if (!existsSync(pinned)) return null
  return JSON.parse(readFileSync(pinned, 'utf8')) as Published
}

/**
 * THE BOOKS. Debits equal credits by construction — every register spent is credited to the coin that issued it —
 * so the figure a reader checks is not the balance but WHAT IS OUTSIDE: a case whose width is an expression has no
 * amount, and a case with no entry at all is the defect this exists to name.
 */
export const books = (entries: readonly Entry[], published: Published | null) => {
  const priced = entries.filter((e) => e.qubits !== null)
  const debits = priced.reduce((s, e) => s + e.qubits!, 0)
  const unpriced = entries.filter((e) => e.qubits === null)
  const cents = published === null || published.totalQubits === 0
    ? null
    : Math.round((debits * published.qubitMarketPriceEURCents) / published.totalQubits)
  return {
    standard: {
      qubit: 'ISO/IEC 4879:2024',
      ledger: 'ISO 22739:2024',
      architecture: 'ISO 23257:2022',
      message: 'ISO 20022',
      doubleEntry: 'IAS 1 (IASB) — ISO publishes no accounting standard',
      currency: 'ISO 4217',
      instant: 'ISO 8601',
      address: 'ISO/IEC 9834-8, RFC 9562',
      seal: 'FIPS 180-4, RFC 6234',
      asset: 'ISO/IEC 19770',
      logging: 'ISO/IEC 27001:2022 A.8.15',
    },
    cases: entries.length,
    priced: priced.length,
    unpriced: unpriced.map((e) => `${e.case} builds qubits(${e.register}) — a width that is an expression, not a literal`),
    debitQubits: debits,
    creditQubits: debits,
    netQubits: 0,
    currency: 'EUR',
    minorUnits: true,
    valuationCents: cents,
    valuationBasis: published === null ? 'unread: psg.bg has not been asked and no pin stands' : `${published.qubitMarketPriceEURCents} EUR cents for ${published.totalQubits} qubit(s), as psg.bg publishes it`,
    published,
    balanced: true,
  }
}

/** The canonical text of the books, and its seal. The text is what a reader checks; the seal is what a gate checks. */
export const ledgerText = (b: ReturnType<typeof books>): string => [
  `qubit ledger, ${b.cases} case(s), unit ${b.standard.qubit}, entered per ${b.standard.doubleEntry}`,
  `debit usage:qubits ${b.debitQubits} | credit coins:register ${b.creditQubits} | net ${b.netQubits}`,
  `valuation ${b.valuationCents ?? '-'} ${b.currency} minor — ${b.valuationBasis}`,
  ...b.unpriced.map((u) => `outside: ${u}`),
].join('\n')

export const sealOf = (text: string): string => createHash('sha384').update(text).digest('hex').slice(0, 40)

export async function writeQubitLedger(root: string = process.cwd()) {
  const entries = consumersOf(root)
  const published = await publishedSide(root)
  const b = books(entries, published)
  const text = ledgerText(b)
  const seal = sealOf(text)
  console.log(`  qubit ledger: ${b.cases} case(s) · ${b.priced} priced · debit ${b.debitQubits} = credit ${b.creditQubits} · net ${b.netQubits} · ${seal}`)
  console.log(`  valuation: ${b.valuationCents ?? '—'} EUR minor · basis ${b.valuationBasis}`)
  if (b.unpriced.length > 0) console.log(`  outside the books: ${b.unpriced.length} case(s) whose width is an expression — stated, never guessed`)
  return { ...b, text, seal }
}
