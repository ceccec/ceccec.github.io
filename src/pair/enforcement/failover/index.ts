// ☳ Zhèn · Thunder · arousing (one name, several candidates: the first that verifies answers, the rest are named) — the TypeScript of src/pair/lean/proofs/failover.lean
/**
 * FAILOVER — one name, several candidates.
 *
 * Owner, 2026-12-07: "let this be functionality of mcp via the theorems". The rule is proved in
 * src/pair/lean/proofs/failover.lean on a model this file mirrors, and `verify:failover` holds this file to that model
 * on the table the Lean kernel decided. A candidate is anything that might answer for one name (a network address for a
 * host, a holder of a file); an attempt asks one candidate; an answer counts only when it is accepted (the certificate
 * names the host, the bytes match the digest). The verdict is true, false or null — never anything else.
 */

/** @rosetta ✦₃ · Thunder · arousing (a candidate that was tried and did not give an accepted answer, with why) */
export type FailoverRefusal<A> = { readonly candidate: A; readonly reason: string }

/** @rosetta ✦₃ · Thunder · arousing (the candidate that answered with what it said, and every candidate refused before it) */
export type FailoverOutcome<A, B> = { readonly chosen: { readonly candidate: A; readonly answer: B } | null; readonly refused: readonly FailoverRefusal<A>[] }

/** @rosetta ✦₃ · Thunder · arousing (try the candidates in order: the first accepted answer is returned, every one before it is refused) */
export async function resolveAcross<A, B>(
  candidates: readonly A[],
  attempt: (candidate: A) => B | null | Promise<B | null>,
  accepts: (answer: B) => boolean | Promise<boolean>,
): Promise<FailoverOutcome<A, B>> {
  const refused: FailoverRefusal<A>[] = []
  for (const candidate of candidates) {
    try {
      const answer = await attempt(candidate)
      if (answer === null) { refused.push({ candidate, reason: 'no answer' }); continue }
      if ((await accepts(answer)) === true) return { chosen: { candidate, answer }, refused }
      refused.push({ candidate, reason: 'answered, not accepted' })
    } catch (e) {
      refused.push({ candidate, reason: e instanceof Error ? e.message : String(e) })
    }
  }
  return { chosen: null, refused }
}

/** @rosetta ✦₃ · Thunder · arousing (true: a verified answer · false: every candidate tried was refused · null: nothing was tried) */
export function failoverVerdict<A, B>(outcome: FailoverOutcome<A, B>): boolean | null {
  if (outcome.chosen !== null) return true
  return outcome.refused.length === 0 ? null : false
}

/** @rosetta ✦₃ · Thunder · arousing (one network address a name might answer at, and the source that named it) */
export type AddressCandidate = { readonly address: string; readonly source: string }

/** @rosetta ✦₃ · Thunder · arousing (a source of addresses for a host: the system resolver, a DNS-over-HTTPS resolver, a resolver asked from another vantage) */
export type AddressSource = { readonly name: string; readonly resolve: (host: string) => Promise<readonly string[]> }

/** @rosetta ✦₃ · Thunder · arousing (what one address said: the status, the body, and whether TLS verified the certificate for the name) */
export type AddressAnswer = { readonly status: number; readonly body: string; readonly authorized: boolean; readonly location?: string | null }

/** @rosetta ✦₃ · Thunder · arousing (every address the sources name for a host, in source order, each once, with the sources that failed) */
export async function addressCandidates(host: string, sources: readonly AddressSource[]): Promise<{ readonly candidates: readonly AddressCandidate[]; readonly failedSources: readonly FailoverRefusal<string>[] }> {
  const candidates: AddressCandidate[] = []
  const failedSources: FailoverRefusal<string>[] = []
  const seen = new Set<string>()
  const answers = await Promise.all(sources.map(async (s) => {
    try { return { name: s.name, addresses: await s.resolve(host) } } catch (e) { return { name: s.name, error: e instanceof Error ? e.message : String(e) } }
  }))
  for (const a of answers) {
    if ('error' in a) { failedSources.push({ candidate: a.name, reason: a.error }); continue }
    for (const address of a.addresses) {
      if (!isIpAddress(address) || seen.has(address)) continue
      seen.add(address)
      candidates.push({ address, source: a.name })
    }
  }
  return { candidates, failedSources }
}

/** @rosetta ✦₃ · Thunder · arousing (an IPv4 or IPv6 address as written — a name, an alias or junk is not one) */
export function isIpAddress(text: string): boolean {
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(text)) return text.split('.').every((octet) => Number(octet) < 2 ** 8)
  if (!text.includes(':') || !/^[0-9a-fA-F:.]+$/.test(text)) return false
  try { new URL(`http://[${text}]/`); return true } catch { return false }
}

/** @rosetta ✦₃ · Thunder · arousing (read one https URL across the addresses of its host: the first address TLS verifies for the name answers) */
export async function readAcross(
  url: string,
  candidates: readonly AddressCandidate[],
  ask: (url: URL, address: string) => Promise<AddressAnswer | null>,
): Promise<FailoverOutcome<AddressCandidate, AddressAnswer>> {
  const target = new URL(url)
  if (target.protocol !== 'https:') throw new Error(`readAcross: https only — without TLS nothing verifies that an address speaks for ${target.hostname}`)
  return resolveAcross(candidates, (candidate) => ask(target, candidate.address), (answer) => answer.authorized === true)
}

const builtin = <T>(id: string): T => {
  const get = typeof process !== 'undefined' ? (process as NodeJS.Process & { getBuiltinModule?: (id: string) => unknown }).getBuiltinModule : undefined
  const mod = get?.(id)
  if (!mod) throw new Error(`failover: ${id} is not available here — choosing an address needs control of the socket, which Node has and Workers and browsers do not`)
  return mod as T
}

/** @rosetta ✦₃ · Thunder · arousing (the system resolver: what this machine would connect to on its own) */
export function systemResolverSource(): AddressSource {
  return { name: 'system resolver', resolve: async (host) => (await builtin<typeof import('node:dns')>('node:dns').promises.lookup(host, { all: true })).map((a) => a.address) }
}

/** @rosetta ✦₃ · Thunder · arousing (a DNS-over-HTTPS resolver, optionally asked how the name resolves from another network) */
export function dohSource(resolver: { readonly name: string; readonly endpoint: string }, vantage?: string): AddressSource {
  return {
    name: vantage ? `${resolver.name} as seen from ${vantage}` : resolver.name,
    resolve: async (host) => {
      const query = `${resolver.endpoint}?name=${encodeURIComponent(host)}&type=A${vantage ? `&edns_client_subnet=${encodeURIComponent(vantage)}` : ''}`
      const response = await fetch(query, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(FAILOVER_RESOLVE_MS) })
      if (!response.ok) throw new Error(`${resolver.name} answered ${response.status}`)
      const answer = (await response.json()) as { Answer?: readonly { readonly type: number; readonly data: string }[] }
      return (answer.Answer ?? []).filter((a) => a.type === 1).map((a) => a.data)
    },
  }
}

/** @rosetta ✦₃ · Thunder · arousing (the resolvers asked besides the system one) */
export const FAILOVER_RESOLVERS = [
  { name: 'cloudflare-dns.com', endpoint: 'https://cloudflare-dns.com/dns-query' },
  { name: 'dns.google', endpoint: 'https://dns.google/resolve' },
] as const

/**
 * WHERE ELSE TO ASK FROM. A host served from several regions answers a resolver with the addresses nearest the asker,
 * so asking from one place names one region. These are networks in different regions, used only as the place the
 * question is asked from (EDNS client subnet): nothing connects to them, and they are a policy typed here — measured on
 * 2026-12-07 to lead one host to address pools in different regions, which is all a vantage is for. The host's own
 * addresses are never typed: they are whatever the resolvers answer, and TLS decides whether one speaks for the name.
 * `--vantage=<subnet>` on the read adds more.
 */
/** @rosetta ✦₃ · Thunder · arousing (the networks a name is also resolved from — a policy, never an address of the host) */
export const FAILOVER_VANTAGES = ['8.8.8.0/24', '8.8.4.0/24', '128.32.0.0/24', '202.12.27.0/24', '200.160.0.0/24', '196.216.2.0/24', '203.119.86.0/24'] as const

/** @rosetta ✦₃ · Thunder · arousing (how long a resolver and an address are each given to answer) */
export const FAILOVER_RESOLVE_MS = 6e3
/** @rosetta ✦₃ · Thunder · arousing (how long one address is given to answer before the next is tried) */
export const FAILOVER_ANSWER_MS = 8e3
/** @rosetta ✦₃ · Thunder · arousing (the most bytes of a body that are kept) */
export const FAILOVER_BODY_BYTES = 2e6

/** @rosetta ✦₃ · Thunder · arousing (the most bytes of a body the read prints unless told otherwise) */
export const FAILOVER_PRINT_BYTES = 4e3

/** @rosetta ✦₃ · Thunder · arousing (the order addresses are sought in: this machine first, then other resolvers, then other vantages — the order is the policy) */
export function defaultAddressSources(moreVantages: readonly string[] = []): AddressSource[] {
  return [systemResolverSource(), ...FAILOVER_RESOLVERS.map((r) => dohSource(r)), ...[...FAILOVER_VANTAGES, ...moreVantages].map((v) => dohSource(FAILOVER_RESOLVERS[1], v))]
}

/**
 * ASK ONE ADDRESS, BY NAME. The request is for the URL as written — the host header and the TLS server name stay the
 * name — and only the socket's destination is pinned to the address. Node verifies the certificate against that name
 * before any byte of the request is sent; this function has no option that changes that, and verify:failover refuses
 * the file if one appears. Reads only: the method is GET and there is no body.
 */
/** @rosetta ✦₃ · Thunder · arousing (GET one https URL from one address of its host, the certificate checked against the name) */
export function askAddress(timeoutMs: number = FAILOVER_ANSWER_MS, headers: Readonly<Record<string, string>> = {}): (url: URL, address: string) => Promise<AddressAnswer | null> {
  return (url, address) => new Promise((resolve, reject) => {
    const https = builtin<typeof import('node:https')>('node:https')
    const family = address.includes(':') ? 6 : 4
    const pinned = (_host: string, options: { all?: boolean } | undefined, done: (error: Error | null, found: string | { address: string; family: number }[], family?: number) => void) =>
      (options?.all ? done(null, [{ address, family }]) : done(null, address, family))
    const request = https.request(url, { method: 'GET', agent: false, headers: { 'user-agent': 'failover-read', accept: 'application/json, text/plain;q=0.9, */*;q=0.1', ...headers }, lookup: pinned as unknown as import('node:net').LookupFunction }, (response) => {
      const chunks: Buffer[] = []
      let kept = 0
      response.on('data', (chunk: Buffer) => { if (kept < FAILOVER_BODY_BYTES) { chunks.push(chunk); kept += chunk.length } })
      response.on('error', (e) => { clearTimeout(timer); reject(e) })
      response.on('end', () => {
        clearTimeout(timer)
        resolve({ status: response.statusCode ?? 0, body: Buffer.concat(chunks).toString('utf8'), authorized: (response.socket as import('node:tls').TLSSocket).authorized === true, location: response.headers.location ?? null })
      })
    })
    const timer = setTimeout(() => request.destroy(new Error(`no answer from ${address} within ${timeoutMs} ms`)), timeoutMs)
    request.on('error', (e) => { clearTimeout(timer); reject(e) })
    request.end()
  })
}

/** @rosetta ✦₃ · Thunder · arousing (the hosts a credential may be sent to, each with the local command that prints it — no other host ever receives one) */
export const FAILOVER_CREDENTIALS: Readonly<Record<string, { readonly command: string; readonly args: readonly string[]; readonly header: string; readonly scheme: string }>> = {
  'api.github.com': { command: 'gh', args: ['auth', 'token'], header: 'authorization', scheme: 'Bearer' },
}

/** @rosetta ✦₃ · Thunder · arousing (the credential header for a host on the list, read from its own command; any other host is refused before the command runs) */
export function credentialHeaders(host: string, read: (command: string, args: readonly string[]) => string): Record<string, string> {
  const listed = Object.prototype.hasOwnProperty.call(FAILOVER_CREDENTIALS, host) ? FAILOVER_CREDENTIALS[host] : undefined
  if (!listed) throw new Error(`failover: no credential is sent to ${host} — only to ${Object.keys(FAILOVER_CREDENTIALS).join(', ')}`)
  const credential = read(listed.command, listed.args).trim()
  if (credential === '') throw new Error(`failover: ${[listed.command, ...listed.args].join(' ')} printed no credential for ${host}`)
  return { [listed.header]: `${listed.scheme} ${credential}` }
}

/**
 * READ ONE URL THROUGH THE MCP DOOR — `run_export src/pair/enforcement/failover/index.ts runFailoverReadExit <url>`.
 * Prints which address answered, which were refused and why, which sources failed, and the body. Flags: --timeout=<ms>
 * per address, --max=<bytes> of body printed, --vantage=<subnet> to also resolve the name as seen from there, --out=<file>
 * to write the whole body to a file instead of printing it, --auth to send the host's own credential (only a host in
 * FAILOVER_CREDENTIALS has one; it is read from that host's command, sent after TLS has verified the name, never printed).
 * A redirect is reported as `location` and not followed: the next read is the caller's, to a host it can see. Exit 0 when the verdict is true, 1 when false, 2 when null.
 */
/** @rosetta ✦₃ · Thunder · arousing (read one https URL across every address the resolvers name for its host, and say which answered) */
export async function runFailoverReadExit(_root: string = '', argv: readonly string[] = []): Promise<number> {
  const url = argv.find((a) => !a.startsWith('--'))
  if (!url) { console.error('failover read: give one https URL'); return 2 }
  const flag = (name: string, fallback: number) => { const raw = argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3); const n = Number(raw); return raw !== undefined && Number.isFinite(n) && n > 0 ? n : fallback }
  const host = new URL(url).hostname
  const moreVantages = argv.filter((a) => a.startsWith('--vantage=')).map((a) => a.slice('--vantage='.length))
  const { candidates, failedSources } = await addressCandidates(host, defaultAddressSources(moreVantages))
  const headers = argv.includes('--auth')
    ? credentialHeaders(host, (command, args) => builtin<typeof import('node:child_process')>('node:child_process').execFileSync(command, [...args], { encoding: 'utf8' }))
    : {}
  const outcome = await readAcross(url, candidates, askAddress(flag('timeout', FAILOVER_ANSWER_MS), headers))
  const verdict = failoverVerdict(outcome)
  const max = flag('max', FAILOVER_PRINT_BYTES)
  const body = outcome.chosen?.answer.body ?? null
  const out = argv.find((a) => a.startsWith('--out='))?.slice('--out='.length)
  if (out && body !== null) builtin<typeof import('node:fs')>('node:fs').writeFileSync(out, body)
  console.log(JSON.stringify({
    url, host, verdict,
    answeredBy: outcome.chosen?.candidate ?? null,
    status: outcome.chosen?.answer.status ?? null,
    refused: outcome.refused.map((r) => ({ ...r.candidate, reason: r.reason })),
    failedSources,
    candidates: candidates.length,
    location: outcome.chosen?.answer.location ?? null,
    bodyBytes: body === null ? null : body.length,
    body: body === null ? null : out ? `written to ${out}` : body.slice(0, max),
  }, null, 2))
  return verdict === true ? 0 : verdict === false ? 1 : 2
}

/** @rosetta ✦₃ · Thunder · arousing (the spec of resolveAcross: every case names the law of failover.lean it exercises) */
export async function runFailoverSpecExit(_root: string = '', _argv: readonly string[] = []): Promise<number> {
  const failures: string[] = []
  const check = (name: string, got: unknown, want: unknown) => {
    const g = JSON.stringify(got), w = JSON.stringify(want)
    if (g !== w) failures.push(`${name}: got ${g}, want ${w}`)
    console.log(`  ${g === w ? 'PASS' : 'FAIL'} ${name}`)
  }
  const shape = async <A, B>(run: () => Promise<FailoverOutcome<A, B>>) => {
    try {
      const o = await run()
      return { chosen: o.chosen?.candidate ?? null, refused: o.refused.map((r) => r.candidate), verdict: failoverVerdict(o) }
    } catch (e) { return { threw: (e as Error).message } }
  }
  const answers = (list: readonly number[]) => (c: number) => (list.includes(c) ? c : null)
  const accepted = (list: readonly number[]) => (b: number) => list.includes(b)

  // S — sound: a candidate that answers with something not accepted is never returned
  check('S1 an answer that is not accepted is refused, not returned', await shape(() => resolveAcross([1], answers([1]), accepted([]))), { chosen: null, refused: [1], verdict: false })
  // C — complete: one accepting candidate anywhere in the list is enough
  check('C1 the last candidate answers after two that do not', await shape(() => resolveAcross([1, 2, 3], answers([3]), accepted([3]))), { chosen: 3, refused: [1, 2], verdict: true })
  // F — first wins: the order of the list is the policy
  check('F1 the earlier of two accepting candidates is returned', await shape(() => resolveAcross([3, 2, 1], answers([1, 2, 3]), accepted([1, 2, 3]))), { chosen: 3, refused: [], verdict: true })
  const asked: number[] = []
  await shape(() => resolveAcross([1, 2, 3], (c: number) => { asked.push(c); return c === 2 ? c : null }, accepted([2])))
  check('F2 no candidate after the one returned is asked', asked, [1, 2])
  // H — honest refusal: nothing returned names every candidate, in order, as many times as offered
  check('H1 every candidate is named when none verifies', await shape(() => resolveAcross([1, 1, 2], answers([]), accepted([]))), { chosen: null, refused: [1, 1, 2], verdict: false })
  const reasons = await (async () => {
    try {
      const o = await resolveAcross<string, number>(['silent', 'lies', 'throws'], (c) => { if (c === 'throws') throw new Error('connect ETIMEDOUT'); return c === 'lies' ? 7 : null }, () => false)
      return o.refused.map((r) => `${r.candidate}: ${r.reason}`)
    } catch (e) { return { threw: (e as Error).message } }
  })()
  check('H2 each refusal says why: no answer, not accepted, or the error it threw', reasons, ['silent: no answer', 'lies: answered, not accepted', 'throws: connect ETIMEDOUT'])
  check('H3 an accepts that throws refuses the candidate and the next one is tried', await shape(() => resolveAcross([1, 2], answers([1, 2]), (b: number) => { if (b === 1) throw new Error('certificate has expired'); return true })), { chosen: 2, refused: [1], verdict: true })
  // N — null is a value: nothing to try is unmeasured, never false
  check('N1 no candidates is null, not false', await shape(() => resolveAcross([], answers([]), accepted([]))), { chosen: null, refused: [], verdict: null })
  check('N2 an asynchronous attempt and accepts are awaited', await shape(() => resolveAcross([1, 2], async (c: number) => (c === 2 ? c : null), async (b: number) => b === 2)), { chosen: 2, refused: [1], verdict: true })

  // A — addresses come from sources, never from memory: merged in source order, each once, junk dropped, failures named
  const source = (name: string, give: readonly string[] | Error): AddressSource => ({ name, resolve: async () => { if (give instanceof Error) throw give; return give } })
  const guarded = async <T>(run: () => Promise<T>) => { try { return await run() } catch (e) { return { threw: (e as Error).message } } }
  check('A1 addresses keep source order and the first source that named them', await guarded(() => addressCandidates('h.example', [source('system', ['192.0.2.1']), source('doh', ['192.0.2.1', '192.0.2.2'])])),
    { candidates: [{ address: '192.0.2.1', source: 'system' }, { address: '192.0.2.2', source: 'doh' }], failedSources: [] })
  check('A2 a source that fails is named with its reason and the others still count', await guarded(() => addressCandidates('h.example', [source('system', new Error('ENOTFOUND')), source('doh', ['2001:db8::1'])])),
    { candidates: [{ address: '2001:db8::1', source: 'doh' }], failedSources: [{ candidate: 'system', reason: 'ENOTFOUND' }] })
  check('A3 what is not an IP address is dropped', await guarded(() => addressCandidates('h.example', [source('doh', ['alias.example.', '192.0.2.3', '999.1.1.1', ''])])),
    { candidates: [{ address: '192.0.2.3', source: 'doh' }], failedSources: [] })
  // R — reading across addresses: accepted means TLS verified the certificate for the name
  const three: AddressCandidate[] = [{ address: '192.0.2.1', source: 'system' }, { address: '192.0.2.2', source: 'doh' }, { address: '192.0.2.3', source: 'vantage' }]
  const fakeAsk = async (_u: URL, address: string): Promise<AddressAnswer | null> => {
    if (address === '192.0.2.1') throw new Error('connect ETIMEDOUT 192.0.2.1:443')
    return { status: 0, body: address, authorized: address === '192.0.2.3' }
  }
  const read = await guarded(async () => { const o = await readAcross('https://h.example/x', three, fakeAsk); return { chosen: o.chosen?.candidate.address ?? null, body: o.chosen?.answer.body ?? null, refused: o.refused.map((r) => `${r.candidate.address}: ${r.reason}`), verdict: failoverVerdict(o) } })
  check('R1 a silent address and an unverified one are refused; the verified one answers', read,
    { chosen: '192.0.2.3', body: '192.0.2.3', refused: ['192.0.2.1: connect ETIMEDOUT 192.0.2.1:443', '192.0.2.2: answered, not accepted'], verdict: true })
  check('R2 no address to try is null, not false', await guarded(async () => failoverVerdict(await readAcross('https://h.example/x', [], fakeAsk))), null)
  const plain: string[] = []
  check('R3 a URL without TLS is not read: nothing would verify the name', await guarded(() => readAcross('http://h.example/x', three, async (_u, address) => { plain.push(address); return { status: 0, body: '', authorized: true } })),
    { threw: 'readAcross: https only — without TLS nothing verifies that an address speaks for h.example' })
  check('R4 and no address was contacted for it', plain, [])

  // K — a credential goes only to a host on the list, and is read only then
  const ran: string[] = []
  const reader = (out: string) => (command: string, args: readonly string[]) => { ran.push([command, ...args].join(' ')); return out }
  const sync = <T>(run: () => T) => { try { return run() } catch (e) { return { threw: (e as Error).message } } }
  check('K1 a listed host gets its header from its own command', sync(() => credentialHeaders('api.github.com', reader('tok\n'))), { authorization: 'Bearer tok' })
  ran.length = 0
  check('K2 a host not on the list is refused', sync(() => credentialHeaders('h.example', reader('tok'))), { threw: 'failover: no credential is sent to h.example — only to api.github.com' })
  check('K3 and its command never ran', ran, [])
  check('K4 a command that prints nothing is not an empty credential', sync(() => credentialHeaders('api.github.com', reader('  \n'))), { threw: 'failover: gh auth token printed no credential for api.github.com' })

  console.log(`failover spec — ${failures.length === 0 ? 'PASS' : 'FAIL'}: ${16 + 4 - failures.length}/${16 + 4}`)
  for (const f of failures) console.error(`  ${f}`)
  return failures.length === 0 ? 0 : 1
}
