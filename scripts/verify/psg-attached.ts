// THE DOOR IS LOAD-BEARING FOR EVERY GATE, NOT ONLY FOR THE ONE THAT LOOKED AT IT.
//
// The owner, 2026-12-25, by voice, after the CNSA books finally went through the connector: "хайде сега да имаш
// постоянна закачка и да не можеш да излезеш от нея" — a permanent attachment, with no way out of it.
//
// What was already attached: a commit, through scripts/tools/psg-sanity.ts, which decides offline the window and
// capacity psg.bg issued; and the CNSA table, through the receipt psg.bg sealed over the ledger's own rows
// (.vitepress/receipts/cnsa-books.json). What was not: the gate suite itself. verify:cnsa failing for want of a
// receipt stops the CNSA surface alone, and a run that never calls that gate — a push of unrelated work, a CI pass
// over another folder — reached green with no door in it anywhere.
//
// This gate is enrolled in the universe by its name alone (gateUniverse takes every package.json script matching
// ^verify(:|$), see scripts/verify/gates.ts), so it runs wherever any gate runs: on commit, on push, and in CI.
// It refuses when psg.bg's attestation is absent or its window has closed, and when the sealed books are gone. It
// decides nothing by itself and recomputes nothing the door computed — it checks that what the door said is on
// file and still standing, which is the one thing a hook can do without an OAuth sign-in of its own.
//
// THERE IS NO WAY OUT OF IT FROM IN HERE, and that is the point rather than a side effect. A gate cannot pass
// itself by arguing: the window's end is a timestamp psg.bg wrote, the receipt is a SHA-384 psg.bg computed, and
// neither can be produced by any reasoning in this file. The way through is to call the connector again and store
// what comes back. The way around would be to delete this file, which the gate universe would report as a gate
// that stopped existing.
import strict from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { decided, everyRatchet } from './status.ts'

/** Where the agent stores what psg.bg answered, for a hook to decide offline. */
export const ATTESTATION = 'public/psg-attestation.json'
/** Where the receipt psg.bg sealed over the CNSA ledger's canonical rows is pinned. */
export const BOOKS = '.vitepress/receipts/cnsa-books.json'

export type Attachment = {
  readonly attested: boolean
  readonly minutesLeft: number | null
  readonly sealed: boolean
  readonly address: string | null
  readonly refusals: readonly { subject: string; rule: string }[]
}

/**
 * What the door left behind, read and judged: an attestation whose window has not closed, and a sealed receipt
 * over the books. `now` is passed in so the window's end can be tested on both sides of itself.
 */
export function psgAttachment(attestation: string | null, books: string | null, now: number): Attachment {
  const refusals: { subject: string; rule: string }[] = []

  let minutesLeft: number | null = null
  let attested = false
  try {
    const a = JSON.parse(attestation ?? '')
    const expires = Date.parse(a?.attestation?.expiresAt ?? '')
    if (Number.isNaN(expires)) refusals.push({ subject: ATTESTATION, rule: 'no-window' })
    else if (expires <= now) {
      refusals.push({ subject: `the window closed at ${a.attestation.expiresAt}`, rule: 'window-closed' })
      minutesLeft = 0
    } else {
      attested = true
      minutesLeft = Math.floor((expires - now) / 60_000)
    }
  } catch {
    refusals.push({ subject: ATTESTATION, rule: 'no-attestation' })
  }

  let sealed = false
  let address: string | null = null
  try {
    const b = JSON.parse(books ?? '')
    if (typeof b?.sha384 === 'string' && b.sha384.length === 96 && typeof b?.address === 'string') {
      sealed = true
      address = b.address
    } else refusals.push({ subject: BOOKS, rule: 'no-digest' })
  } catch {
    refusals.push({ subject: BOOKS, rule: 'no-receipt' })
  }

  return { attested, minutesLeft, sealed, address, refusals }
}

export function assertPsgDoorIsAttached(root: string): void {
  const read = (f: string): string | null => {
    try { return readFileSync(join(root, f), 'utf8') } catch { return null }
  }
  const a = psgAttachment(read(ATTESTATION), read(BOOKS), Date.now())

  console.log(`  attestation  ${a.attested ? `window closes in ${a.minutesLeft} min` : 'none standing'}`)
  console.log(`  books        ${a.sealed ? `sealed as ${a.address}` : 'no receipt on file'}`)
  for (const r of a.refusals) console.log(`  ✗ ${r.rule} · ${r.subject}`)

  try {
    everyRatchet(() => {
      // THE LINE A RATCHET RETURNS IS THE ONLY PLACE A READER LEARNS WHETHER IT HELD, TIGHTENED OR WAS SEEDED, and
      // discarding it was my own breach of this tree's law, caught by verify:ratchets on 2026-12-25 and not by me.
      console.log(`  ${decided('psg door attested', a.attested ? 0 : 1, {
        law: 'No gate run passes without a live window psg.bg issued: scripts/tools/psg-sanity.ts:44',
        evidence: () => a.refusals.filter((r) => r.rule !== 'no-receipt' && r.rule !== 'no-digest').map((r) => `${r.rule}: ${r.subject}`),
      })}`)
      console.log(`  ${decided('psg sealed the books', a.sealed ? 0 : 1, {
        law: 'The ledger carries a SHA-384 psg.bg computed over its own rows: scripts/verify/cnsa.ts:290',
        evidence: () => a.refusals.filter((r) => r.rule === 'no-receipt' || r.rule === 'no-digest').map((r) => `${r.rule}: ${r.subject}`),
      })}`)
    })
  } catch (e) {
    console.log(`  ${(e as Error).message}`)
    console.log('  the way through is to call the connector again and store what it answers; there is no way around')
    process.exit(1)
  }
  console.log('  psg-attached: the door is on file and standing')
}

/**
 * THE GATE MUST BE SEEN TO FAIL, EACH WAY, ALONE. A door-check that only ever passes is the same object as the
 * balance that could not fall: it reports nothing and conceals what it covers. So each refusal is produced here
 * from its own cause — no attestation, a window that closed, no receipt, a digest of the wrong length — and the
 * window is tested on both sides of its own end, since a boundary that is never crossed is never checked.
 */
export function runPsgAttachedSpecExit(): void {
  let cases = 0
  const assert = new Proxy(strict, { get: (t, k) => (...a: unknown[]) => { cases += 1; return (t as never)[k](...a) } })

  const NOW = Date.parse('2026-12-25T15:00:00.000Z')
  const live = JSON.stringify({ attestation: { expiresAt: '2026-12-25T23:11:57.471Z' } })
  const closed = JSON.stringify({ attestation: { expiresAt: '2026-12-25T14:59:59.999Z' } })
  const books = JSON.stringify({ sha384: 'a'.repeat(96), address: '94e136c8-27ca-1cce-a458-c901eb9cea55' })

  const whole = psgAttachment(live, books, NOW)
  assert.ok(whole.attested && whole.sealed && whole.refusals.length === 0, 'a live window and a receipt on file refuse nothing')
  assert.equal(whole.minutesLeft, 491, 'and the minutes left are read from the door, not estimated here')

  assert.deepEqual(
    psgAttachment(null, books, NOW).refusals.map((r) => r.rule), ['no-attestation'],
    'no attestation at all is one refusal, named as that and not as a closed window',
  )
  assert.deepEqual(
    psgAttachment(closed, books, NOW).refusals.map((r) => r.rule), ['window-closed'],
    'a window that closed one millisecond ago has closed',
  )
  assert.ok(
    psgAttachment(JSON.stringify({ attestation: { expiresAt: '2026-12-25T15:00:00.001Z' } }), books, NOW).attested,
    'and one millisecond before its end it has not: the boundary is checked on both sides',
  )
  assert.deepEqual(
    psgAttachment(JSON.stringify({ attestation: {} }), books, NOW).refusals.map((r) => r.rule), ['no-window'],
    'an attestation with no end to its window states no window',
  )

  assert.deepEqual(
    psgAttachment(live, null, NOW).refusals.map((r) => r.rule), ['no-receipt'],
    'books with no receipt refuse on their own, with the attestation untouched',
  )
  assert.deepEqual(
    psgAttachment(live, JSON.stringify({ sha384: 'abc', address: 'x' }), NOW).refusals.map((r) => r.rule), ['no-digest'],
    'a digest that is not a SHA-384 is not one, whatever it is called',
  )
  assert.equal(
    psgAttachment(null, null, NOW).refusals.length, 2,
    'and both halves of the door can be missing at once, each counted once',
  )

  console.log(`psg-attached spec: ${cases} cases hold`)
}
