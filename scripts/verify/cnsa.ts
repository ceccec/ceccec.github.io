/**
 * CNSA 2.0 IS PROCESSED BY QPU, AND THIS GATE ONLY READS ITS RECEIPTS.
 *
 * Nothing here computes a digest, a key or a signature. qpu ports every CNSA 2.0 member (SHA-384/512,
 * AES-256-GCM, ML-KEM-1024, ML-DSA-87, LMS/HSS), runs each port against NIST's pinned ACVP file with the
 * runtime's native crypto as an oracle, seals every case, logs the batch in one RFC 6962 Merkle tree and
 * signs its root with ML-DSA-87; each suite is its own MCP tool. This gate asks qpu which tools are CNSA 2.0
 * suites, calls every one, and holds only when every receipt holds on every side. A side qpu could not reach
 * is owed, and owed is red: there is no exception list.
 *
 * The verdict is written to .vitepress/receipts/cnsa.json, the one piece of metadata the next process reads,
 * and on red it names the next call: the first failing suite, run again at qpu once qpu serves it whole.
 */
import assert from 'node:assert/strict'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export const QPU_MCP = 'https://qpu.uuidna.com/api/mcp'

type Acvp = { file: string; pinned: boolean; total: number; ran: number; passed: number; owed: number } | null
export type SuiteReceipt = {
  term: string; address: string; holds: boolean; verified: boolean; native: boolean | null; acvp: Acvp
  log: { rfc: number; root: string; index: number; included: boolean }
  signature: { algorithm: string; fips: number; publicKey: string; verified: boolean }
  owed: readonly { suite: string; side: string; cases: number | null }[]
  next: { tool: string; arguments: Record<string, unknown> }
}
export type Failing = { suite: string | null; rule: string }
export type Unanswered = { suite: string; error: string }
export type CnsaVerdict = { holds: boolean; suites: number; failing: Failing[]; next: { tool: string; arguments: Record<string, unknown> } | null }

/** The suites are the tools qpu itself describes as CNSA 2.0: read from its catalogue, never listed here. */
export const cnsaSuitesOf = (tools: readonly { name: string; description?: string }[]): string[] =>
  tools.filter((t) => /\bCNSA 2\.0\b/u.test(t.description ?? '')).map((t) => t.name)

const rulesBroken = (r: SuiteReceipt): string[] => {
  const a = r.acvp
  return [
    ...(r.holds === true ? [] : ['holds']),
    ...(r.verified === true ? [] : ['verified']),
    ...(r.log?.included === true ? [] : ['included']),
    ...(r.signature?.verified === true ? [] : ['signature']),
    ...(r.signature?.algorithm === 'ML-DSA-87' ? [] : ['ml-dsa-87']),
    ...(a !== null && a !== undefined && a.pinned && a.ran > 0 && a.passed === a.ran ? [] : ['acvp']),
    ...(r.native === false ? ['native'] : []),
    ...((a?.owed ?? 0) > 0 || r.native === null || (r.owed?.length ?? 0) > 0 ? ['owed'] : []),
  ]
}

/** Every receipt judged on every side; red when qpu serves no suite, or any suite went unanswered or broke a rule. */
export function cnsaVerdict(receipts: readonly SuiteReceipt[], unanswered: readonly Unanswered[] = []): CnsaVerdict {
  const failing: Failing[] = [
    ...(receipts.length + unanswered.length === 0 ? [{ suite: null, rule: 'no-suite' }] : []),
    ...unanswered.map((u) => ({ suite: u.suite, rule: 'unanswered' })),
    ...receipts.flatMap((r) => rulesBroken(r).map((rule) => ({ suite: r.term, rule }))),
  ]
  const first = failing.find((f) => f.suite !== null)
  return { holds: failing.length === 0, suites: receipts.length + unanswered.length, failing, next: first ? { tool: first.suite!, arguments: {} } : null }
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

const receiptOf = (result: Record<string, unknown>): SuiteReceipt => {
  const structured = result.structuredContent as SuiteReceipt | undefined
  if (structured) return structured
  const text = (result.content as { type: string; text?: string }[] | undefined)?.find((c) => c.type === 'text')?.text
  return JSON.parse(text ?? '{}') as SuiteReceipt
}

export const RECEIPT = '.vitepress/receipts/cnsa.json'

/** The gate: qpu's catalogue read, every CNSA 2.0 suite called, the verdict written as the receipt and exit 1 on red. */
export async function assertCnsaHold(root: string = process.cwd()): Promise<void> {
  const tools = (await qpu('tools/list', {})).tools as { name: string; description?: string }[]
  const suites = cnsaSuitesOf(tools)
  const receipts: SuiteReceipt[] = [], unanswered: Unanswered[] = []
  for (const suite of suites) {
    try {
      const result = await qpu('tools/call', { name: suite, arguments: {} })
      if (result.isError) unanswered.push({ suite, error: JSON.stringify(result.content) })
      else receipts.push(receiptOf(result))
    } catch (e) { unanswered.push({ suite, error: (e as Error).message }) }
  }
  const verdict = cnsaVerdict(receipts, unanswered)
  const receipt = {
    gate: 'verify:cnsa', standard: 'CNSA 2.0', processedBy: QPU_MCP, ...verdict,
    rows: receipts.map((r) => ({ suite: r.term, address: r.address, holds: r.holds, root: r.log?.root, signature: r.signature?.algorithm, publicKey: r.signature?.publicKey })),
    unanswered,
  }
  mkdirSync(join(root, '.vitepress/receipts'), { recursive: true })
  writeFileSync(join(root, RECEIPT), `${JSON.stringify(receipt, null, 2)}\n`)
  console.log(JSON.stringify(receipt))
  if (!verdict.holds) process.exit(1)
}

/** The spec: the receipts qpu's suite doors answer, each bent one way, so every rule of the verdict is seen to fail on its own. */
const good = (suite: string): SuiteReceipt => ({
  term: suite, address: `addr-${suite}`, holds: true, verified: true, native: true,
  acvp: { file: suite, pinned: true, total: 10, ran: 10, passed: 10, owed: 0 },
  log: { rfc: 6962, root: 'root', index: 0, included: true },
  signature: { algorithm: 'ML-DSA-87', fips: 204, publicKey: 'pk', verified: true },
  owed: [], next: { tool: 'SHA2-512', arguments: {} },
})

export function runCnsaSpecExit(): void {
  const listed = [
    { name: 'SHA2-384', description: 'SHA2-384 (FIPS 180-4, CNSA 2.0)' },
    { name: 'SHA2-256', description: 'SHA2-256 (FIPS 180-4)' },
    { name: 'seal', description: 'SHA-256 of a text' },
  ]
  assert.deepEqual(cnsaSuitesOf(listed), ['SHA2-384'], 'a suite is a tool qpu describes as CNSA 2.0, and only that')

  const ok = cnsaVerdict([good('SHA2-384'), good('SHA2-512')])
  assert.equal(ok.holds, true)
  assert.deepEqual(ok.failing, [])

  const none = cnsaVerdict([])
  assert.equal(none.holds, false, 'qpu serving no CNSA 2.0 suite is red, never vacuously green')
  assert.deepEqual(none.failing, [{ suite: null, rule: 'no-suite' }])

  const bent: [string, (r: SuiteReceipt) => SuiteReceipt][] = [
    ['holds', (r) => ({ ...r, holds: false })],
    ['verified', (r) => ({ ...r, verified: false })],
    ['included', (r) => ({ ...r, log: { ...r.log, included: false } })],
    ['signature', (r) => ({ ...r, signature: { ...r.signature, verified: false } })],
    ['ml-dsa-87', (r) => ({ ...r, signature: { ...r.signature, algorithm: 'Ed25519' } })],
    ['acvp', (r) => ({ ...r, acvp: null })],
    ['acvp', (r) => ({ ...r, acvp: { ...r.acvp!, passed: 9 } })],
    ['acvp', (r) => ({ ...r, acvp: { ...r.acvp!, pinned: false } })],
    ['acvp', (r) => ({ ...r, acvp: { ...r.acvp!, ran: 0, passed: 0 } })],
    ['owed', (r) => ({ ...r, acvp: { ...r.acvp!, owed: 2 } })],
    ['native', (r) => ({ ...r, native: false })],
    ['owed', (r) => ({ ...r, native: null })],
    ['owed', (r) => ({ ...r, owed: [{ suite: 'SHA2-384', side: 'native', cases: null }] })],
  ]
  for (const [rule, bend] of bent) {
    const v = cnsaVerdict([good('SHA2-512'), bend(good('SHA2-384'))])
    assert.equal(v.holds, false, `${rule} bent must be red`)
    assert.ok(v.failing.some((f) => f.suite === 'SHA2-384' && f.rule === rule), `${rule}: ${JSON.stringify(v.failing)}`)
    assert.ok(!v.failing.some((f) => f.suite === 'SHA2-512'), 'one bent receipt does not taint another')
    assert.deepEqual(v.next, { tool: 'SHA2-384', arguments: {} }, 'the next call is the first failing suite, run again at qpu')
  }

  const thrown = cnsaVerdict([good('SHA2-512')], [{ suite: 'ML-KEM-keyGen-FIPS203', error: 'tool not found' }])
  assert.equal(thrown.holds, false, 'a suite qpu could not answer is red')
  assert.deepEqual(thrown.failing, [{ suite: 'ML-KEM-keyGen-FIPS203', rule: 'unanswered' }])
  console.log('cnsa spec: 17 cases hold')
}
