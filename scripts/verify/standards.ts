/**
 * THE WORLD'S STANDARDS, LINKED TO THE MEANING THEY FIX.
 *
 * The author, on the call of 2026-12-23: tie the world standards to the same meaning and put real links to
 * the outside — NIST, CERN, Open Data, every API there is — so each meaning is seen reflecting in real
 * experiments. Measured first: the whole tree cited four distinct authoritative hosts, and of 647 Lean pages
 * and 764 statements NOT ONE named a CODATA quantity. An outbound link invented to fill that gap would be
 * the free variation the same call forbids.
 *
 * So the table is SERVED, never typed. The qpu/psg door `nist_portal` states the portals, each with its own
 * URL and the qpu doors it is reached through, the attest APIs (the CODATA table, CSRC post-quantum, CERN
 * Open Data records) and the NIST theorems the tree already decides. nist:fetch seals that answer under its
 * sha384; this gate refuses any URL on a page that the seal does not carry.
 */

import { everyRatchet, ratchet } from './status.ts'

export const SERVED = '.vitepress/data/standards.json'
// The PUBLIC door. psg's own nist_portal states the 20 portals, but psg/api/mcp answers "Authentication
// required for this RBAC slug context", and a gate that cannot run unattended is no gate. qpu's `attest`
// door is open, and it states the same ground: the APIs it measured, the ISO dimensions and the theorems.
const DOOR = 'https://qpu.uuidna.com/mcp'

/** An API as the door states it: its own id, its own name, its own address, and what the door measured there. */
export type Api = { readonly id: string; readonly name: string; readonly url: string; readonly open: boolean; readonly measured: string }
export type Sealed = {
  readonly fetchedAt: string
  readonly sha384: string
  /** The door that served this, and where it was asked — so a page naming the section names the door and
   *  not a phrase of mine. No door serves a section heading, and none is invented in its place. */
  readonly door: string
  readonly endpoint: string
  readonly apis: readonly Api[]
  readonly iso: readonly string[]
  readonly theorems: readonly string[]
}

/** An entry is linkable when it is a plain absolute http(s) address with no blank for a caller to fill. */
export function linkable(api: Api): boolean {
  return /^https?:\/\/[^<>${}]+$/.test(api.url)
}

/** Only an http(s) address of a host the seal carries counts as a served link. */
export function hostsOf(sealed: Sealed): readonly string[] {
  const hosts = new Set<string>()
  for (const { url } of sealed.apis) {
    const m = /^https?:\/\/([^/]+)/.exec(url)
    if (m) hosts.add(m[1]!.toLowerCase())
  }
  return [...hosts]
}

/** THE SITE'S OWN ADDRESSES, which no door serves and none of which names a standard: the repository the
 *  source is read from, the deposit, the author's identifier, and the licence the pages carry. */
export const OWN_HOSTS = ['github.com', 'raw.githubusercontent.com', 'doi.org', 'orcid.org', 'zenodo.org', 'creativecommons.org', 'ceccec.github.io'] as const

export async function readSealed(root: string = process.cwd()): Promise<Sealed | null> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const at = path.join(root, SERVED)
  if (!fs.existsSync(at)) return null
  return JSON.parse(fs.readFileSync(at, 'utf8')) as Sealed
}

/** nist:fetch — ask the door and seal what it answers. Nothing here composes a URL. */
export async function runNistFetch(root: string = process.cwd()): Promise<void> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const crypto = await import('node:crypto')
  const body = JSON.stringify({
    jsonrpc: '2.0', id: 1, method: 'tools/call',
    params: { name: 'attest', arguments: {} },
  })
  const res = await fetch(DOOR, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body })
  const text = await res.text()
  const line = text.split('\n').find((l) => l.startsWith('data: '))
  const answer = JSON.parse(line ? line.slice(6) : text) as { result?: { structuredContent?: Record<string, unknown> } }
  const content = answer.result?.structuredContent
  if (!content) throw new Error(`the door answered without structured content (${text.slice(0, 200)})`)
  const sealed: Sealed = {
    fetchedAt: new Date().toISOString(),
    door: 'attest',
    endpoint: DOOR,
    sha384: crypto.createHash('sha384').update(JSON.stringify(content)).digest('hex'),
    apis: (content['apis'] as Api[]) ?? [],
    iso: ((content['iso'] as { dimensions?: string[] })?.dimensions ?? []),
    theorems: (content['theorems'] as string[]) ?? [],
  }
  if (!sealed.apis.length) throw new Error('the door served no api; nothing is written by hand in its place')
  fs.writeFileSync(path.join(root, SERVED), `${JSON.stringify(sealed, null, 2)}\n`)
  console.log(`${SERVED}: ${sealed.apis.length} api(s), ${sealed.iso.length} iso dimension(s), ${sealed.theorems.length} theorem(s) · sha384 ${sealed.sha384.slice(0, 16)}…`)
}

export async function assertStandards(root: string = process.cwd()): Promise<void> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const sealed = await readSealed(root)
  if (!sealed) throw new Error(`${SERVED} is absent — run standards:fetch; no outbound link is written by hand`)
  const hosts = hostsOf(sealed)
  if (!hosts.length) throw new Error(`${SERVED} carries no host`)
  console.log(`standards: ${sealed.apis.length} api(s) · ${sealed.iso.length} iso dimension(s) · ${hosts.length} host(s) served`)

  // A LINK IS AN ADDRESS, NOT A TEMPLATE. Two of the door's own entries stand for a question asked of a
  // host that the caller names — crt.sh/?q=<host> and tls://<host>:443 — so they are recorded in the seal
  // and never rendered: a page cannot link to a blank. Every other served entry must be a plain address,
  // because a relative or templated one would resolve against this site and say the standard is ours.
  const renderable = sealed.apis.filter((a) => linkable(a))
  const bad = sealed.apis.filter((a) => !linkable(a) && !/[<>${}]/.test(a.url))
  if (bad.length) throw new Error(`${bad.length} served link(s) are neither an address nor a template: ${bad.map((a) => a.url).join(' · ')}`)
  console.log(`standards.every-rendered-link-is-an-address: holds — ${renderable.length} address(es), ${sealed.apis.length - renderable.length} template(s) held back`)

  // THE LAW: NO OUTBOUND ADDRESS IS WRITTEN BY HAND. Every external host a rendered page carries is either
  // one the door served or one of the site's own (its repository, its deposit, its author, its licence).
  // The author, 2026-12-23: the meaning comes from its first source, with no free variation — and a URL is
  // the shortest claim of all, since it says where a thing is true.
  const served = new Set<string>([...hosts, ...OWN_HOSTS])
  const surfaces = (dir: string): string[] => {
    const out: string[] = []
    const walk = (where: string): void => {
      for (const entry of fs.readdirSync(where) as string[]) {
        if (entry === 'node_modules' || entry === 'dist' || entry === 'cache') continue
        const full = path.join(where, String(entry))
        if (fs.statSync(full).isDirectory()) walk(full)
        else if (/\.vue$/.test(String(entry))) out.push(full)
      }
    }
    if (fs.existsSync(path.join(root, dir))) walk(path.join(root, dir))
    return out
  }
  const handWritten: string[] = []
  for (const file of surfaces('.vitepress/theme')) {
    for (const m of (fs.readFileSync(file, 'utf8') as string).matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
      const host = m[1]!.toLowerCase()
      if (host === 'www.w3.org') continue // the SVG and XML namespaces, which are not links at all
      if (!served.has(host)) handWritten.push(`${path.relative(root, file)} → ${host}`)
    }
  }
  everyRatchet(() => {
    console.log(
      ratchet('standards.hand-written-outbound-hosts', handWritten.length, {
        evidence: () => handWritten,
        law: 'an address typed into a page is a claim about where something is true that no source stands behind: every outbound host belongs to the sealed answer of a door or to the site itself, and each fall here is one more link a reader can follow back to the standard that fixes the meaning',
      }),
    )
  })

  const { leanPagePaths } = await import('../../src/pair/formal/proofs/index.ts')
  const pages = leanPagePaths(root)
  const carried = pages.filter((p) => (p.params as { standards?: unknown[] }).standards?.length).length
  if (carried !== pages.length) {
    throw new Error(`${pages.length - carried} of ${pages.length} Lean page(s) carry no served standard, so a reader cannot reach the source the numbers are measured at`)
  }
  console.log(`standards.every-lean-page-carries-the-sources: holds — ${pages.length} page(s), ${sealed.apis.filter((a) => a.open && linkable(a)).length} source(s) each`)
}
