/**
 * SERVE THE 686 — THE DOOR ANSWERS, THIS FILE ONLY RECORDS.
 *
 * The author's order, 2026-12-23: "Serve the 686". 686 theorem animations are drawn from a title keyword
 * because no Lean name decides them, and the earlier measurement settled that they cannot be served by
 * linking the corpus: of 239 proved-but-unlinked theorems, none bears a title's name (verify:lean-link).
 *
 * qpu's `match` door decides a statement and, where it routes one, hands back the Lean itself:
 *
 *   route: { routed: true, theorems: [{ theorem: "textbook_shor_nine_code", lean: "theorem …", says: "…" }] }
 *
 * So the Lean is FETCHED, never written here — the author's rule, "never ever manually writen", and
 * "prose comes from standard meaning only". This file posts each title to the door exactly as the title
 * reads, stores the answer verbatim with the address and SHA-256 the door sealed it under, and writes
 * nothing of its own into the text. A title the door does not admit stays unserved: the court's own rule
 * travels with the answer — legal_only_the_proven_is_admitted, only the proven is admitted — and a claim
 * never exceeds the proven.
 *
 *   `npm run lean:serve`        — ask the door for every unserved title, append to the sealed answers
 *   `npm run lean:serve -- 32`  — ask for at most 32, to measure the rate before spending the whole run
 *   `npm run lean:served`       — what the answers hold: admitted, routed, unknown, impossible
 *
 * The answers live in .vitepress/data/lean-served.json, keyed by title, so a run resumes where it stopped
 * and never asks twice. Nothing in it is edited by hand; to refresh a title, delete its key and run again.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { everyRatchet, ratchet } from './status.ts'

const DOOR = 'https://qpu.uuidna.com/mcp'
const ANSWERS = '.vitepress/data/lean-served.json'
const AT_ONCE = 4

/** One title's answer, exactly as the door sealed it. */
export type ServedAnswer = {
  title: string
  verdict: string
  routed: boolean
  theorems: { theorem: string; lean: string; says: string }[]
  address: string
  sha256: string
  asked: string
  note: string
  /** THE WITNESS THAT ADMITS A TITLE IS AN EXAMPLE THAT REPLAYS, not the routed theorem list: the route is
   *  the door's own shared-word routing, which it labels as such. Every example names the kernel-accepted
   *  theorem it rests on (textbook { axioms: true }), so the example id is the link to Lean that is sound. */
  examples: string[]
}

export type ServedFile = { door: string; answers: Record<string, ServedAnswer> }

export function readAnswers(root: string = process.cwd()): ServedFile {
  const path = join(root, ANSWERS)
  if (!existsSync(path)) return { door: DOOR, answers: {} }
  return JSON.parse(readFileSync(path, 'utf8')) as ServedFile
}

function writeAnswers(root: string, file: ServedFile): void {
  writeFileSync(join(root, ANSWERS), `${JSON.stringify(file, null, 2)}\n`)
}

/** One statement, put to the door and read back whole. The door's own event stream carries one data line. */
export async function askTheDoor(statement: string): Promise<ServedAnswer> {
  const response = await fetch(DOOR, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'match', arguments: { statement } } }),
    signal: AbortSignal.timeout(60_000),
  })
  if (!response.ok) throw new Error(`match — the door answered ${response.status} for ${statement.slice(0, 60)}`)
  const raw = await response.text()
  const line = raw.split('\n').find((l) => l.startsWith('data: '))
  if (!line) throw new Error(`match — no data line in the door's answer for ${statement.slice(0, 60)}`)
  const result = (JSON.parse(line.slice(6)) as { result?: Record<string, unknown> }).result
  const structured = (result?.structuredContent ?? {}) as {
    verdict?: string
    route?: { routed?: boolean; theorems?: { theorem?: string; lean?: string; says?: string }[] }
    witnesses?: { missing?: string[]; present?: string[] }
    evidence?: string[]
  }
  const proof = ((result?._meta as { proof?: { answer?: { address?: string; sha256?: string } } } | undefined)?.proof ?? {}) as {
    answer?: { address?: string; sha256?: string }
  }
  return {
    title: statement,
    verdict: String(structured.verdict ?? 'unknown'),
    routed: Boolean(structured.route?.routed),
    theorems: (structured.route?.theorems ?? []).map((t) => ({
      theorem: String(t.theorem ?? ''),
      lean: String(t.lean ?? ''),
      says: String(t.says ?? ''),
    })),
    address: String(proof.answer?.address ?? ''),
    sha256: String(proof.answer?.sha256 ?? ''),
    asked: new Date().toISOString().slice(0, 10),
    note: (structured.witnesses?.missing ?? []).join(' · ').slice(0, 400),
    examples: [
      ...new Set(
        [...(structured.witnesses?.present ?? []), ...(structured.evidence ?? [])]
          .flatMap((line) => [...String(line).matchAll(/example ([a-z0-9][a-z0-9.-]*)/g)].map((m) => m[1]!)),
      ),
    ],
  }
}

/** Ask for every title the answers do not hold yet, a few at a time, and keep what comes back. */
export async function runServe(root: string = process.cwd(), argv: readonly string[] = []): Promise<number> {
  const limit = Number(argv[0] ?? '0') || Number.POSITIVE_INFINITY
  const { movieTitles } = await import('./lean-link.ts')
  const { withoutLean } = await movieTitles()
  const file = readAnswers(root)
  const pending = withoutLean.filter((t) => !file.answers[t]).slice(0, limit === Infinity ? undefined : limit)
  console.log(`lean:serve — ${withoutLean.length} title(s) without a Lean name, ${Object.keys(file.answers).length} already asked, asking ${pending.length}`)
  let asked = 0
  for (let i = 0; i < pending.length; i += AT_ONCE) {
    const batch = pending.slice(i, i + AT_ONCE)
    const answers = await Promise.all(
      batch.map((t) => askTheDoor(t).catch((error: Error) => ({ error: error.message, title: t }) as const)),
    )
    for (const answer of answers) {
      if ('error' in answer) {
        console.log(`  ✗ ${answer.title.slice(0, 70)} — ${answer.error.slice(0, 80)}`)
        continue
      }
      // THE FILE IS NORMALISED, SO A NEW ANSWER ENTERS NORMALISED. The first run of this appended the raw
      // shape into a normalised file and left two shapes in one document, which the readers below then
      // tripped over. The Lean joins the dictionary; the answer keeps the names.
      const normalised = file as unknown as NormalisedFile
      normalised.theorems ??= {}
      for (const t of answer.theorems) if (t.theorem && !normalised.theorems[t.theorem]) normalised.theorems[t.theorem] = { lean: t.lean, says: t.says }
      ;(normalised.answers as unknown as Record<string, unknown>)[answer.title] = {
        verdict: answer.verdict,
        routed: answer.routed,
        names: answer.theorems.map((t) => t.theorem).filter(Boolean),
        address: answer.address,
        sha256: answer.sha256,
        asked: answer.asked,
        note: answer.note,
        examples: answer.examples,
      }
      asked += 1
    }
    writeAnswers(root, file)
    if (asked && asked % 40 === 0) console.log(`  … ${asked} asked`)
  }
  const held = Object.values((file as unknown as NormalisedFile).answers)
  console.log(
    `lean:serve — ${asked} asked this run, ${held.length} held · routed ${held.filter((a) => a.routed).length} · ` +
      `verdicts ${[...new Set(held.map((a) => a.verdict))].join(', ')}`,
  )
  return 0
}

/** What the sealed answers hold, without asking the door again. */
export function runServedExit(root: string = process.cwd()): number {
  const held = Object.values(readAnswers(root).answers)
  if (!held.length) {
    console.log('lean:served — no answer held yet; npm run lean:serve asks the door')
    return 0
  }
  const byVerdict = new Map<string, number>()
  for (const a of held) byVerdict.set(a.verdict, (byVerdict.get(a.verdict) ?? 0) + 1)
  const names = new Map<string, number>()
  for (const a of held) for (const name of (a as unknown as { names?: string[] }).names ?? []) names.set(name, (names.get(name) ?? 0) + 1)
  console.log(`lean:served — ${held.length} answer(s) held from ${readAnswers(root).door}`)
  for (const [verdict, n] of [...byVerdict].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  verdict ${verdict}`)
  console.log(`  ${String(names.size).padStart(4)}  distinct theorem(s) routed, the commonest:`)
  for (const [name, n] of [...names].sort((a, b) => b[1] - a[1]).slice(0, 10)) console.log(`        ${String(n).padStart(4)} × ${name}`)
  return 0
}

/**
 * THE ANSWERS, NORMALISED — the same Lean was repeated once per title it is routed to, and 1,572 theorems
 * across 686 answers made a 9 MB file out of perhaps a tenth of that in distinct text. The Lean itself moves
 * to a dictionary keyed by the theorem's name, exactly as the door spelled both, and each title keeps the
 * names. Nothing is rewritten: `npm run lean:serve` can rebuild every byte from the door.
 */
export type NormalisedFile = {
  door: string
  theorems: Record<string, { lean: string; says: string }>
  answers: Record<string, { verdict: string; routed: boolean; names: string[]; address: string; sha256: string; asked: string; note: string }>
}

export function runNormaliseExit(root: string = process.cwd()): number {
  const file = readAnswers(root) as ServedFile & Partial<NormalisedFile>
  if (file.theorems) {
    console.log('✓ lean:normalise — the answers are already normalised')
    return 0
  }
  const theorems: NormalisedFile['theorems'] = {}
  const answers: NormalisedFile['answers'] = {}
  for (const [title, a] of Object.entries(file.answers)) {
    for (const t of a.theorems) if (t.theorem && !theorems[t.theorem]) theorems[t.theorem] = { lean: t.lean, says: t.says }
    answers[title] = {
      verdict: a.verdict,
      routed: a.routed,
      names: a.theorems.map((t) => t.theorem).filter(Boolean),
      address: a.address,
      sha256: a.sha256,
      asked: a.asked,
      note: a.note,
    }
  }
  const out: NormalisedFile = { door: file.door, theorems, answers }
  writeFileSync(join(root, ANSWERS), `${JSON.stringify(out, null, 2)}\n`)
  console.log(`lean:normalise — ${Object.keys(theorems).length} distinct theorem(s), ${Object.keys(answers).length} answer(s)`)
  return 0
}

/** The titles the court admits: verdict served, with the theorems that decide them. */
export function admitted(root: string = process.cwd()): { title: string; names: string[] }[] {
  const file = readAnswers(root) as unknown as NormalisedFile
  return Object.entries(file.answers ?? {})
    .filter(([, a]) => a.verdict === 'served' && a.names.length)
    .map(([title, a]) => ({ title, names: a.names }))
}

/**
 * WHAT THE DOOR SERVES SOUNDLY, BY THE AUTHOR'S OWN RULE — "each theorem name is the axiom it represents".
 *
 * A routed theorem is not a decision: the door routes by shared words and labels its own routes so. An
 * admitted title is not a decided statement either: `match` admits a title when a CALL answers it, and the
 * admitting examples bear no relation to the mathematics — "Hurwitz 7D cross product" is admitted by
 * algorithm-impossible-decode, "R(3,5) = 14" by algorithm-steane. Neither may become a registry row: such a
 * row claims those theorems DECIDE that title, and the animation it draws would look proved.
 *
 * The one sound test is the author's: the name must be the subject. A title is served when the example that
 * admits it names the title's own words — generic door words (algorithm, leads, fold, verify, …) carry no
 * subject and are dropped, because they would match every title equally. Of 686, that is one.
 */
const DOOR_WORDS = new Set([
  'algorithm', 'algorithms', 'leads', 'fold', 'attest', 'verify', 'example', 'qpu', 'textbook', 'clay',
  'compete', 'google', 'metrics', 'match', 'prose', 'wave', 'seal', 'code', 'codes', 'discover', 'audit',
  'mongo', 'stripe', 'legal', 'apis', 'css', 'dashboard', 'clone', 'e2e', 'echo', 'shard', 'imagine',
  'roadmap', 'software', 'statements', 'repositories', 'quantumlib', 'processor', 'circuit', 'readiness',
  'extend', 'currency', 'patents', 'send', 'receive', 'validate', 'translate', 'jsonld',
])

function subjectWords(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2 && !DOOR_WORDS.has(w)),
  )
}

/** The titles whose admitting example names the title's own subject — the door serving them, not routing them. */
export function soundlyServed(root: string = process.cwd()): { title: string; example: string; verdict: string }[] {
  const file = readAnswers(root) as unknown as NormalisedFile & {
    answers: Record<string, { verdict: string; examples?: string[] }>
  }
  const out: { title: string; example: string; verdict: string }[] = []
  for (const [title, answer] of Object.entries(file.answers ?? {})) {
    const titleWords = subjectWords(title)
    for (const example of answer.examples ?? []) {
      const own = subjectWords(example)
      if (own.size && [...own].every((w) => titleWords.has(w))) {
        out.push({ title, example, verdict: answer.verdict })
        break
      }
    }
  }
  return out
}

export function assertLeanServe(root: string = process.cwd()): void {
  const file = readAnswers(root) as unknown as NormalisedFile & { answers: Record<string, { verdict: string; routed: boolean }> }
  const answers = Object.entries(file.answers ?? {})
  const sound = soundlyServed(root)
  const soundTitles = new Set(sound.map((s) => s.title))
  const unserved = answers.filter(([title]) => !soundTitles.has(title)).map(([title]) => title)
  console.log(
    `lean-serve: ${answers.length} title(s) put to the door · ${answers.filter(([, a]) => a.routed).length} routed by shared words · ` +
      `${answers.filter(([, a]) => a.verdict === 'served').length} admitted by a call · ${sound.length} served by name`,
  )
  for (const s of sound) console.log(`  served: ${s.title} ← ${s.example}`)
  everyRatchet(() => {
    console.log(
      ratchet('lean-serve.titles-the-door-does-not-serve', unserved.length, {
        evidence: () => unserved,
        law: "a title is served when the door's own witness names the title's subject, and routed is not served: the door routes by shared words and says so, and a registry row written from a route claims a decision nobody proved",
      }),
    )
  })
}
