/**
 * The three perspectives as one attestation: technical, legal, accounting — validated by a git hook and by a
 * Payload hook from the same function.
 *
 * WHAT THIS FILE DOES AND, MORE IMPORTANTLY, WHAT IT DOES NOT. It proves nothing itself. The three verdicts are
 * decided at the doors — qpu.verify { evidence: true } for the technical, qpu.legal { texts } for the legal, and
 * the register coin's own chain through qpu.verify { uuid } for the accounting — and an agent signed in to those
 * doors is the only thing that can reach them. This file stores what the agent brought back and then answers one
 * question offline: does that attestation still hold, and is it still inside its window? That is the same division
 * `scripts/tools/psg-sanity.ts` already keeps, and for the same reason it gives in its own words — the check is
 * performed through the connector and the hook validates the attestation it issued, so no credential ever sits in
 * a hook and no hook waits on a network.
 *
 * WHY ONE FILE FOR TWO HOOKS. git and Payload ask the same question at different moments: git before a commit
 * enters the history, Payload before a document enters the database. A second implementation of the same question
 * is a second thing that can disagree with the first, so there is one validator, `refusalsOf`, and two thin
 * callers: the CLI below for `.githooks/pre-commit`, and `payloadHook` for a Payload collection's beforeChange.
 *
 * THE THREE PERSPECTIVES, each where it actually applies:
 *  - TECHNICAL. Every theorem the kernel accepts, decided by its evidence. The verdict holds when nothing is owed
 *    and nothing is unverifiable. It is silent, by construction, about a theorem the kernel does NOT accept: a
 *    module that fails to build carries no unproven assertion either, so a clean technical verdict is a statement
 *    about the built set and about nothing else. This file records `accepted` beside `verified` so the two can
 *    never be read as one number.
 *  - LEGAL. The claims the tree makes about licence, authorship, representation and its own disclaimer, as the
 *    legal door lists them, with the count of security checks that actually measured something. A security total
 *    with nothing measured is recorded as unmeasured, never as passed.
 *  - ACCOUNTING. Double entry, per IAS 1 (IASB) — ISO publishes no accounting standard. Three sets of books must
 *    each balance: the register coin's chain (ISO 22739:2024 ledger, ISO 23257:2022 architecture, ISO 20022
 *    message, ISO 4217 currency, ISO/IEC 9834-8 address), this tree's local side, and the published side psg.bg
 *    serves. Balanced means debits equal credits in each, not that the three agree with one another — they count
 *    different registers, and saying otherwise would be a number invented to look tidy.
 *
 * Run: node scripts/tools/three-perspectives.ts            — validate, exit 1 on refusal
 *      node scripts/tools/three-perspectives.ts --write    — store an attestation read from stdin
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/** Where the attestation lives: served, so anyone can read what the hooks were shown. */
export const THREE_FILE = join(process.cwd(), 'public/three-perspectives.json')

/** How long an attestation answers for. The doors' own sign-in window is eight hours; this follows it. */
export const WINDOW_MS = 8 * 60 * 60 * 1000

export type Technical = {
  readonly theorems: number
  readonly verified: number
  readonly owed: number
  readonly unverifiable: number
  readonly holds: boolean
  readonly notAccepted: readonly string[]
}

export type Legal = {
  readonly claims: number
  readonly securityMeasured: number
  readonly securityPassed: number
  readonly disclaimer: string
}

/**
 * One line of a book's credit side, named. A book whose credit is a single figure says what the figure is and not
 * where it comes from: `122` reads as a constant until the lines show it is what remains once a cost is paid.
 */
export type Line = { readonly name: string; readonly amount: number }

export type Books = {
  readonly name: string
  readonly debits: number
  readonly credits: number
  readonly standard: string
  /** When present, these must sum to `credits`: the credit side broken into the parts that make it up. */
  readonly lines?: readonly Line[]
}

export type Accounting = { readonly books: readonly Books[] }

export type Perspectives = {
  readonly issuedAt: string
  readonly technical: Technical
  readonly legal: Legal
  readonly accounting: Accounting
  readonly seal?: string
}

/**
 * Key order, every level down, so the same attestation always seals to the same digest.
 *
 * The first version of the seal below passed `Object.keys(body).sort()` as JSON.stringify's second argument. That
 * argument is a REPLACER, not an ordering: an array there keeps only properties whose names it lists, at every
 * level. The seal therefore covered the four top-level names and none of the values beneath them, and a test that
 * changed `legal.claims` from 18 to 999 was accepted without a word. A seal that looks like it covers content and
 * does not is worse than no seal, because it is believed.
 */
const canonical = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(canonical)
    : v !== null && typeof v === 'object'
      ? Object.fromEntries(
          Object.keys(v as Record<string, unknown>)
            .sort()
            .map((k) => [k, canonical((v as Record<string, unknown>)[k])]),
        )
      : v

/** The seal: SHA-384 of the attestation's own canonical text, FIPS 180-4, the seal field itself left out. */
export const sealOf = (a: Perspectives): string => {
  const { seal: _seal, ...body } = a
  return createHash('sha384').update(JSON.stringify(canonical(body))).digest('hex')
}

/**
 * The one question both hooks ask. Pure: it reads nothing and calls nothing, so the same inputs always give the
 * same refusals, and a hook can run it in a millisecond.
 */
export const refusalsOf = (a: Perspectives | null, now: number): readonly string[] => {
  if (a === null) return ['no attestation: an agent must bring one from the doors first']
  const refused: string[] = []

  const issued = Date.parse(a.issuedAt ?? '')
  if (Number.isNaN(issued)) refused.push('the attestation states no issuing instant (ISO 8601)')
  else if (now - issued > WINDOW_MS) refused.push(`the attestation is older than its window (issued ${a.issuedAt})`)
  else if (issued > now) refused.push(`the attestation is dated ahead of now (${a.issuedAt})`)

  if (a.seal !== undefined && a.seal !== sealOf(a)) refused.push('the attestation does not match its own seal')

  const t = a.technical
  if (t === undefined) refused.push('no technical perspective')
  else {
    if (!t.holds) refused.push('the technical perspective does not hold')
    if (t.owed > 0) refused.push(`${t.owed} theorem(s) owe evidence`)
    if (t.unverifiable > 0) refused.push(`${t.unverifiable} theorem(s) are unverifiable`)
    if (t.verified !== t.theorems) refused.push(`${t.theorems - t.verified} of ${t.theorems} accepted theorem(s) are not verified`)
    // Not a refusal: a theorem the kernel does not accept is work, not a false claim. It is named so that a clean
    // technical line can never be read as covering it.
  }

  const l = a.legal
  if (l === undefined) refused.push('no legal perspective')
  else if (l.securityMeasured > 0 && l.securityPassed < l.securityMeasured) {
    refused.push(`${l.securityMeasured - l.securityPassed} of ${l.securityMeasured} security check(s) failed`)
  }

  const books = a.accounting?.books
  if (books === undefined || books.length === 0) refused.push('no accounting perspective')
  else for (const b of books) {
    if (b.debits !== b.credits) refused.push(`${b.name}: debit ${b.debits} ≠ credit ${b.credits} (IAS 1 (IASB))`)
    if (b.lines !== undefined) {
      /**
       * A line of zero is refused before the sum is taken. The sum alone lets a cost be erased and the book still
       * tie: moving the 6 fixed bits of a UUID into the 122 free ones gives 128 + 0 = 128, which balances while
       * saying the cost does not exist. A part that is named is a part that is there, so its figure is above zero.
       * This refuses the erasure without asserting what the figure is -- that is decided at the door, not here.
       */
      for (const l of b.lines) {
        if (l.amount <= 0) refused.push(`${b.name}: the line ${l.name} is named and carries ${l.amount} (IAS 1 (IASB))`)
      }
      const sum = b.lines.reduce((n, l) => n + l.amount, 0)
      if (sum !== b.credits) {
        const parts = b.lines.map((l) => `${l.name} ${l.amount}`).join(' + ')
        refused.push(`${b.name}: ${parts} = ${sum}, not the credit ${b.credits} (IAS 1 (IASB))`)
      }
    }
  }

  return refused
}

/** Read the stored attestation, or null when there is none. */
export const stored = (file = THREE_FILE): Perspectives | null =>
  existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Perspectives) : null

/** Store what an agent brought back from the doors, sealed by its own content. */
export const writeAttestation = (text: string, file = THREE_FILE): Perspectives => {
  const body = JSON.parse(text) as Perspectives
  const a: Perspectives = { ...body, issuedAt: body.issuedAt ?? new Date().toISOString() }
  const sealed: Perspectives = { ...a, seal: sealOf(a) }
  writeFileSync(file, `${JSON.stringify(sealed, null, 2)}\n`)
  return sealed
}

/** Print the verdict the way the other hooks in this tree print theirs. */
export const report = (a: Perspectives | null, refused: readonly string[]): void => {
  if (a !== null && refused.length === 0) {
    const names = a.technical.notAccepted
    console.log(
      `  three perspectives: ${a.technical.verified}/${a.technical.theorems} verified · ` +
        `${a.legal.claims} legal claim(s) · ${a.accounting.books.length} set(s) of books balanced`,
    )
    if (names.length > 0) {
      console.log(`      outside the technical line: ${names.length} theorem(s) the kernel does not accept — ${names.join(', ')}`)
    }
    return
  }
  for (const r of refused) console.log(`  ✗ three perspectives: ${r}`)
}

/**
 * The Payload caller: a collection's beforeChange hook. It asks the stored attestation the same question the git
 * hook asks and refuses the write when it does not hold, so a document cannot enter the database behind a verdict
 * that has lapsed. It performs no network call and holds no credential, exactly as the git hook does not.
 */
export const payloadHook = async ({ data }: { readonly data: unknown }): Promise<unknown> => {
  const a = stored()
  const refused = refusalsOf(a, Date.now())
  if (refused.length > 0) throw new Error(`three perspectives refuse this write: ${refused.join('; ')}`)
  return data
}

if (process.argv[1]?.endsWith('three-perspectives.ts')) {
  if (process.argv.includes('--write')) {
    const a = writeAttestation(readFileSync(0, 'utf8'))
    console.log(`  three perspectives: attestation stored — issued ${a.issuedAt}, seal ${a.seal?.slice(0, 8)}`)
  } else {
    const a = stored()
    const refused = refusalsOf(a, Date.now())
    report(a, refused)
    process.exit(refused.length === 0 ? 0 : 1)
  }
}
