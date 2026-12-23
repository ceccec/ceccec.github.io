/**
 * CNSA 2.0 IS PROCESSED BY QPU, AND THIS GATE ONLY READS ITS RECEIPTS.
 *
 * Nothing here computes a digest, a key or a signature, and nothing here names an algorithm. The suite comes from
 * qpu's own crypto door — `seal { cnsa: true, text }` answers the suite under the NSA names, the SHA-384 and SHA-512
 * of the text, and the fold address beside them — and the standard it is judged against comes from the kernel's own
 * list, `Nist.cnsa2ApprovedAlgorithms` in lean/Qpu/General/Nist/cnsa2ApprovedAlgorithms.lean, read from that source.
 * The gate compares the two, member by member, and every difference is named: an algorithm the kernel approves that
 * the door does not serve is owed, and an algorithm the door serves that the kernel does not approve is unapproved.
 * A member the door offers no argument for is owed too. Owed is red: there is no exception list.
 *
 * NSA publishes the suite itself, and its hosts (media.defense.gov, www.nsa.gov) refuse an automated read: measured
 * 2026-12-23, HTTP 403 on CSI_CNSA_2.0_FAQ_.PDF, CSA_CNSA_2.0_ALGORITHMS_.PDF and the Post-Quantum Cryptography page.
 * So the publication is UNREAD here, the gate says so as its own rule, and no list in this file stands in for it: the
 * kernel's list is what the tree asserts, not what NSA states, and the two are not the same claim.
 *
 * The verdict is written to .vitepress/receipts/cnsa.json, the one piece of metadata the next process reads, and on
 * red it names the next call: the door of the first failing member, run again at qpu once qpu serves it whole.
 */
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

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
export type CnsaVerdict = {
  holds: boolean; approved: number; served: number
  failing: Failing[]; next: { tool: string; arguments: Record<string, unknown> } | null
}

/** The standard as the kernel states it: the algorithms of Nist.cnsa2ApprovedAlgorithms, read from its Lean source. */
export const approvedOf = (lean: string): string[] => {
  const body = /def cnsa2ApprovedAlgorithms\s*:\s*List String\s*:=\s*\[([^\]]*)\]/u.exec(lean)?.[1]
  return body === undefined ? [] : [...body.matchAll(/"([^"]+)"/gu)].map((m) => m[1]!)
}

/** A member's door at qpu: the argument of the crypto tool whose own description names it, never a mapping typed here.
 *  A name is matched on its letters and digits alone, so AES-256 finds the argument that says AES-256-GCM. */
const letters = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]+/gu, '')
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

/** Every side judged: what the door served, what the kernel approves, which member has a door, and the publication. */
export function cnsaVerdict(input: {
  readonly approved: readonly string[]
  readonly receipt: CnsaReceipt | null
  readonly doors: readonly Door[]
  /** NSA's text as a reader pinned it, or null while PUBLICATION_FILE is absent. */
  readonly publication: string | null
}): CnsaVerdict {
  const { approved, receipt, doors, publication } = input
  const publicationRead = publication !== null
  const said = letters(publication ?? '')
  // A publication states a member when its name appears as one run, or when every part of three letters or more does:
  // NSA writes "LMS and HSS" for HSS/LMS, so the parts decide, and SLH-DSA-256 is stated only where "slh" itself is.
  // This reads names, and the receipt lists every member with its verdict so the parameter sets are read beside it.
  const statedIn = (member: string): boolean => {
    const parts = member.toLowerCase().split(/[^a-z0-9]+/u).filter((x) => x.length >= 3)
    return said.includes(letters(member)) || (parts.length > 0 && parts.every((x) => said.includes(x)))
  }
  const suite = receipt?.suite ?? []
  const same = (a: string, b: string) => letters(a) === letters(b) || letters(a).startsWith(letters(b)) || letters(b).startsWith(letters(a))
  const failing: Failing[] = [
    ...(receipt === null ? [{ subject: null, rule: 'no-receipt' }] : []),
    ...(approved.length === 0 ? [{ subject: null, rule: 'no-standard' }] : []),
    ...approved.filter((a) => !suite.some((s) => same(s, a))).map((a) => ({ subject: a, rule: 'owed' })),
    ...suite.filter((s) => !approved.some((a) => same(s, a))).map((s) => ({ subject: s, rule: 'unapproved' })),
    ...doors.filter((d) => d.argument === null).map((d) => ({ subject: d.member, rule: 'no-door' })),
    ...(receipt !== null && hexLen(receipt.sha384) === 96 ? [] : [{ subject: 'SHA-384', rule: 'digest' }]),
    ...(receipt !== null && hexLen(receipt.sha512) === 128 ? [] : [{ subject: 'SHA-512', rule: 'digest' }]),
    ...(receipt !== null && typeof receipt.address === 'string' && receipt.address.length > 0 ? [] : [{ subject: null, rule: 'address' }]),
    ...(receipt !== null && (receipt.theorems?.length ?? 0) > 0 ? [] : [{ subject: null, rule: 'theorem' }]),
    // read, the publication decides the standard itself: an algorithm the kernel approves and NSA does not state is
    // not CNSA 2.0, whatever this tree holds
    ...(publicationRead ? approved.filter((a) => !statedIn(a)).map((a) => ({ subject: a, rule: 'unpublished' })) : [{ subject: PUBLICATION, rule: 'standard-unread' }]),
  ]
  const first = failing.find((f) => f.subject !== null && f.rule !== 'standard-unread')
  const argument = first ? doors.find((d) => same(d.member, first.subject!))?.argument ?? null : null
  return {
    holds: failing.length === 0,
    approved: approved.length,
    served: suite.length,
    failing,
    next: first ? { tool: 'seal', arguments: argument ? { [argument]: true, text: first.subject! } : { cnsa: true, text: first.subject! } } : null,
  }
}

let id = 0
/** One JSON-RPC call to qpu's MCP over streamable HTTP; an event stream is read for its last data line. */
async function qpu(method: string, params: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(QPU_MCP, {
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

/** The gate: qpu's CNSA receipt read, judged against the kernel's approved list, written as the receipt, exit 1 on red. */
export async function assertCnsaHold(root: string = process.cwd()): Promise<void> {
  const read = (file: string): string | null => { try { return readFileSync(join(root, file), 'utf8') } catch { return null } }
  // an absent kernel source is no standard, not a crash: the gate says so and stays red
  const approved = approvedOf(read(APPROVED_LEAN) ?? '')
  const publication = read(PUBLICATION_FILE)
  let receipt: CnsaReceipt | null = null
  let unanswered: string | null = null
  let properties: Record<string, { description?: string }> = {}
  try {
    const tools = (await qpu('tools/list', {})).tools as { name: string; inputSchema?: { properties?: Record<string, { description?: string }> } }[]
    properties = tools.find((t) => t.name === 'seal')?.inputSchema?.properties ?? {}
    const answer = await qpu('tools/call', { name: 'seal', arguments: { cnsa: true, text: `${RECEIPT} ${new Date().toISOString().slice(0, 10)}` } })
    const read = receiptOf(answer)
    if (answer.isError || read.phase !== 'cnsa') unanswered = JSON.stringify(read.says ?? answer.content)
    else receipt = read
  } catch (e) { unanswered = (e as Error).message }
  const doors = doorsOf(approved, properties)
  const verdict = cnsaVerdict({ approved, receipt, doors, publication })
  const out = {
    gate: 'verify:cnsa', standard: 'CNSA 2.0', processedBy: QPU_MCP, publication: PUBLICATION, publicationRead: publication !== null, publicationFile: PUBLICATION_FILE,
    ...verdict,
    suite: receipt?.suite ?? [], approvedList: approved, doors, unanswered,
    receipt: receipt === null ? null : { address: receipt.address, sha384: receipt.sha384, sha512: receipt.sha512, theorems: receipt.theorems },
  }
  mkdirSync(join(root, '.vitepress/receipts'), { recursive: true })
  writeFileSync(join(root, RECEIPT), `${JSON.stringify(out, null, 2)}\n`)
  console.log(JSON.stringify(out))
  if (!verdict.holds) process.exit(1)
}

/** The spec: every rule of the verdict seen to fail on its own, and the whole holding only when nothing is owed. */
export function runCnsaSpecExit(): void {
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
  const green = cnsaVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT })
  assert.equal(green.holds, true, 'every member served, approved, doored, and the publication read')
  assert.deepEqual(green.failing, [])
  assert.equal(green.next, null)

  const unread = cnsaVerdict({ approved, receipt: whole, doors: everyDoor, publication: null })
  assert.equal(unread.holds, false, 'NSA unread is red: the kernel asserting the list is not NSA stating it')
  assert.deepEqual(unread.failing, [{ subject: PUBLICATION, rule: 'standard-unread' }])
  assert.equal(unread.next, null, 'an unread publication names no call at qpu')

  const none = cnsaVerdict({ approved, receipt: null, doors: everyDoor, publication: NSA_TEXT })
  assert.equal(none.holds, false, 'qpu serving no CNSA receipt is red, never vacuously green')
  assert.ok(none.failing.some((f) => f.rule === 'no-receipt'))
  assert.ok(none.failing.some((f) => f.subject === 'SHA-384' && f.rule === 'digest'))

  const noStandard = cnsaVerdict({ approved: [], receipt: whole, doors: [], publication: NSA_TEXT })
  assert.ok(noStandard.failing.some((f) => f.rule === 'no-standard'), 'no kernel list is red')
  assert.ok(noStandard.failing.some((f) => f.subject === 'ML-KEM-1024' && f.rule === 'unapproved'), 'with no standard every served member is unapproved')

  const short = cnsaVerdict({ approved, receipt: { ...whole, suite: ['ML-KEM-1024', 'ML-DSA-87', 'HSS/LMS', 'SHA-384', 'SHA-512'] }, doors: everyDoor, publication: NSA_TEXT })
  assert.deepEqual(short.failing, [{ subject: 'AES-256', rule: 'owed' }], 'an approved algorithm the door does not serve is owed, by name')
  assert.deepEqual(short.next, { tool: 'seal', arguments: { cnsa: true, text: 'AES-256' } }, 'the next call is that member at its door')

  const extra = cnsaVerdict({ approved, receipt: { ...whole, suite: [...approved, 'SLH-DSA-256'] }, doors: everyDoor, publication: NSA_TEXT })
  assert.deepEqual(extra.failing, [{ subject: 'SLH-DSA-256', rule: 'unapproved' }], 'an algorithm the kernel does not approve is unapproved, by name')

  assert.deepEqual(
    doorsOf(['AES-256', 'HSS/LMS'], { aead: { description: 'AES-256-GCM, the suite member' }, text: { description: 'a text' } }),
    [{ member: 'AES-256', argument: 'aead' }, { member: 'HSS/LMS', argument: null }],
    'a door is the argument whose own description names the member, on letters alone',
  )
  const doorless = cnsaVerdict({ approved, receipt: whole, doors: doorsOf(approved, { cnsa: { description: 'SHA-384 and SHA-512 and ML-KEM-1024 and ML-DSA-87 and AES-256-GCM' } }), publication: NSA_TEXT })
  assert.deepEqual(doorless.failing, [{ subject: 'HSS/LMS', rule: 'no-door' }], 'a member with no argument at qpu is owed as no-door')

  for (const [rule, bend] of [
    ['digest', (r: CnsaReceipt) => ({ ...r, sha384: 'short' })],
    ['digest', (r: CnsaReceipt) => ({ ...r, sha512: 'b'.repeat(96) })],
    ['address', (r: CnsaReceipt) => ({ ...r, address: '' })],
    ['theorem', (r: CnsaReceipt) => ({ ...r, theorems: [] })],
  ] as const) {
    const v = cnsaVerdict({ approved, receipt: bend(whole), doors: everyDoor, publication: NSA_TEXT })
    assert.equal(v.holds, false, `${rule} bent must be red`)
    assert.ok(v.failing.some((f) => f.rule === rule), `${rule}: ${JSON.stringify(v.failing)}`)
  }
  const unpublished = cnsaVerdict({
    approved: [...approved, 'SLH-DSA-256'],
    receipt: { ...whole, suite: [...approved, 'SLH-DSA-256'] },
    doors: [...everyDoor, { member: 'SLH-DSA-256', argument: 'slh' }],
    publication: NSA_TEXT,
  })
  assert.deepEqual(unpublished.failing, [{ subject: 'SLH-DSA-256', rule: 'unpublished' }], 'an algorithm NSA does not state is not CNSA 2.0, whatever the kernel holds')
  const everyOneStated = cnsaVerdict({ approved, receipt: whole, doors: everyDoor, publication: NSA_TEXT })
  assert.equal(everyOneStated.holds, true, 'the publication stating every approved algorithm is the green path')
  console.log('cnsa spec: 22 cases hold')
}
