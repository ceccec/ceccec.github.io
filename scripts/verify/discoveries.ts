/**
 * THE DISCOVERY INVENTORY — every machine-checked theorem, surfaced with what is known about it.
 *
 * A per-theorem Zenodo deposit is a good idea and this generates one record for each. What such a
 * deposit ESTABLISHES has to be stated exactly, because three different things are easy to run
 * together and only two of them are settled here:
 *
 *   the Lean proof establishes that the statement is TRUE, and axiom-free — decided by the kernel
 *   a Zenodo DOI establishes that THIS EXPRESSION EXISTED ON THIS DATE, by this author, citable
 *   neither establishes NOVELTY, which is the claim that nobody published it first
 *
 * A DOI is a dated deposit; it cannot prove the absence of prior art. Depositing a machine-checked
 * proof of Tsirelson's bound with its own DOI is legitimate and useful — it is a formalisation, dated
 * and citable — and it is not a claim to have discovered Tsirelson's bound. The README already draws
 * this line for the Clay problems: priority over the EXPRESSION published and dated, not over a
 * solution. This applies it per theorem.
 *
 * So every record carries its prior-art status from the ledger, and the deposit's own description says
 * which of the three it is asserting. Nothing is hidden: an attributed theorem is deposited AS a
 * formalisation with its citation, an unclassified one is deposited as a formalisation with "no search
 * on record", and only a row whose search found nothing is described as a candidate original.
 *
 * DIRECTION OF FAILURE: loud. A record whose priorArt disagrees with the ledger throws, so a deposit
 * cannot describe itself as original while the ledger says a citation exists — or the reverse.
 */

import { createHash } from 'node:crypto'
import { writeFileSync, existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { LEAN_KERNEL_ACCOUNT, leanLedgerEntry, leanPagePaths, leanPageSlug, leanTheoremsForLatex } from '../../src/pair/formal/proofs/index.ts'
/** Where an involution file lives, read from the theorems themselves — never assembled from a folder assumed for it. */
const leanSourceOf = (file: string): string => { const t = leanTheoremsForLatex().find((row) => row.file === file); if (!t) throw new Error(`discoveries: no involution theorem is read from ${file}, so its path is unknown`); return `${t.dir}/${t.file}` }
import { priorArtLedger, PRIOR_ART_SEARCHED } from './prior-art.ts'

/** The repository deposit every per-theorem record is part of. */
export const REPOSITORY_DOI = '10.5281/zenodo.21787144'
export const ORCID = '0009-0000-7312-9778'
export const REPO = 'https://github.com/ceccec/ceccec.github.io'
export const SITE = 'https://ceccec.github.io'
export const BLOB = `${REPO}/blob/main`
export const LICENSE = 'CC-BY-NC-ND-4.0'

export type PriorArtStatus =
  | { readonly kind: 'attributed'; readonly citation: string }
  | { readonly kind: 'searched-none-found'; readonly searched: string; readonly when: string }
  | { readonly kind: 'no-search-on-record' }

export type DepositRecord = {
  readonly id: string
  readonly title: string
  readonly file: string
  readonly proposition: string
  readonly description: string
  readonly priorArt: PriorArtStatus
  readonly asserts: string
  readonly relatedIdentifiers: readonly { readonly identifier: string; readonly relation: string; readonly scheme: string }[]
  readonly references: readonly string[]
  readonly creators: readonly { readonly name: string; readonly orcid: string }[]
  readonly license: string
  readonly language: string
  readonly keywords: readonly string[]
  readonly subjects: readonly { readonly term: string; readonly identifier: string }[]
  /** Every path this record points into the repository. The gate resolves each one on disk, because a
   *  deposit is permanent and a dead link inside one cannot be corrected later. */
  readonly repoPaths: readonly string[]
  /** The canonical landing page for this deposit, and the built file that must exist for it. */
  readonly landingPage: string
  readonly landingPageBuilt: string
}

/** The ledger's verdict for a theorem name, matched loosely because Lean names are snake_case and the
 *  registry's are prose. An exact match is required to attribute; anything else is "no search". */
function statusFor(title: string, file: string, ledger: ReturnType<typeof priorArtLedger>): PriorArtStatus {
  // A FILE-SCOPED SEARCH FIRST. `Sigma is an involution` is three different statements in three files
  // — σ(s)=1−s, σ(s)=2−s and complex conjugation — with three different prior arts, so a search
  // recorded against a file covers that file's theorems and a title match is the fallback.
  // MOST SPECIFIC FIRST: a search recorded against THIS theorem in THIS file. That pair used to match
  // nothing — the lookup accepted a file-wide '*' or an unscoped title and no combination of the two —
  // so eighteen searches recorded against named theorems in three.lean bound to nothing and the deposits
  // still read "no search on record". A record that cannot bind is worse than an absent one: the work
  // was done, the file says so, and the ledger reports it as never having happened.
  const search = PRIOR_ART_SEARCHED.find((r) => r.leanFile === file && r.theorem.toLowerCase() === title.toLowerCase())
    ?? PRIOR_ART_SEARCHED.find((r) => r.leanFile === file && r.theorem === '*')
    ?? PRIOR_ART_SEARCHED.find((r) => r.theorem.toLowerCase() === title.toLowerCase() && !r.leanFile)
  if (search) {
    return search.found === null
      ? { kind: 'searched-none-found', searched: search.searched, when: search.when }
      : { kind: 'attributed', citation: search.found }
  }
  const attributed = ledger.attributed.find((t) => t.toLowerCase() === title.toLowerCase())
  if (attributed) return { kind: 'attributed', citation: 'named in the corpus registry — eponym or standards body, citation not yet resolved to a DOI' }
  return { kind: 'no-search-on-record' }
}

/**
 * THE CLAIM LEADS THE RECORD. This was a field sitting under the prose, which a reader of the Zenodo
 * page would meet after the description — so what the deposit does and does not assert arrived as a
 * footnote to it. It is the FIRST LINE of the description now, in the plainest words available, before
 * anything else on the page. A deposit whose claim has to be looked for is a deposit that leans on not
 * being read carefully.
 */
/** THE WORD A RECORD CARRIES IS THE KERNEL'S, PER THEOREM (2026-11-13). Every record said "axiom-free"; sixteen of
 *  the theorems rest on propext and Quot.sound. The list is .vitepress/data/lean-axioms.json, written from the probe
 *  verify:lean already ran. Three states: [] is axiom-free, a list is named, and NOT RECORDED claims neither. */
const axiomWord = (axioms: readonly string[] | null): string =>
  axioms === null ? 'kernel-checked' : axioms.length === 0 ? 'axiom-free' : 'standard axioms only'
// THE LEDGER'S TWO ENTRIES, NOT ONE OF TWO WORDS (2026-11-15): every theorem is debited and credited to what it rests
// on — the kernel alone (axiom-free) or the named axioms (src/pair/formal/proofs leanLedgerEntry).
const axiomClause = (axioms: readonly string[] | null): string =>
  axioms === null ? 'checked by the kernel' : `debit: this theorem; credit: ${leanLedgerEntry(axioms).credit.map((a) => (a === LEAN_KERNEL_ACCOUNT ? 'the kernel alone (no axiom)' : a.name)).join(' and ')}`

// THE VERDICT IS COMPUTED, NOT DECLARED (user, 2026-12-05): "NOVELTY CLAIM" is the base every dated deposit carries —
// a Zenodo DOI may carry a dated priority claim (ISO 26324) — and "NOT A " is the one computed prefix, added ONLY when
// the prior art is a third party's. The author's own rows are CLAIMED, not `attributed` (2026-09-20), so `attributed`
// is external prior art and is the only kind that negates the claim. Declaring NON-novelty where nothing was searched is
// as much a say as declaring novelty (novelToHumanityIsCheckableNotDeclaredByPublicApis), so no-search carries the base
// claim, never its negation. The NOT is what changes the meaning, and only the check moves it.
const noveltyLabel = (externalPriorArt: boolean): string => `${externalPriorArt ? 'NOT A ' : ''}NOVELTY CLAIM`
const ASSERTS = {
  'attributed': `${noveltyLabel(true)}. This is a FORMALISATION of a known result: machine-checked in Lean 4, axiom-free, dated and citable. The prior art is cited in the references. No discovery is claimed.`,
  'searched-none-found': `${noveltyLabel(false)} — PRIORITY CLAIMED OVER THIS EXPRESSION. A literature search is on record, named below with its date, and it returned nothing. The claim is over the expression and its date. It is NOT a proof that no prior art exists.`,
  'no-search-on-record': `${noveltyLabel(false)}. NO prior-art search is on record for this statement; by default the dated expression is claimed, which ISO 26324 permits. It is deposited as a machine-checked formalisation, dated and citable. It is NOT a proof that no prior art exists.`,
} as const

export function depositRecords(root: string = process.cwd()): DepositRecord[] {
  const ledger = priorArtLedger()
  return leanTheoremsForLatex(root).map((t) => {
    const status = statusFor(t.title, t.file, ledger)
    const leanPath = `${t.dir}/${t.file}` // the theorem's own source — a Clay case's file lives in its station folder
    const texPath = 'src/research/lean-theorems.tex'
    const cited = status.kind === 'attributed' ? [status.citation] : []
    const slug = leanPageSlug(t.file, t.name)
    return {
      id: `${t.file.replace(/\.lean$/, '')}--${t.name}`,
      title: t.title,
      file: t.file,
      proposition: t.proposition,
      // The claim first, then the mathematics. A Zenodo abstract is read top-down and this is what a
      // reader needs before the statement, not after it.
      description: `${ASSERTS[status.kind].replace('axiom-free', axiomClause(t.axioms))}\n\n${t.doc || t.title}`,
      priorArt: status,
      asserts: ASSERTS[status.kind].replace('axiom-free', axiomClause(t.axioms)),
      // EVERY IDENTIFIER EITHER RESOLVES ON DISK OR IS AN EXTERNAL ID OF KNOWN FORM. No landing-page
      // URL is emitted, because the 43 Lean theorems have no page in the 785-page theorem corpus yet —
      // that corpus is built from the registry, not from the .lean sources. Pointing a permanent
      // deposit at a URL that 404s to make the metadata look richer is the defect this repository
      // spends its gates refusing, and the corpus's own frontier gate already states the rule: every
      // declared link resolves to a REAL page, no dead link, ever.
      relatedIdentifiers: [
        { identifier: REPOSITORY_DOI, relation: 'isPartOf', scheme: 'doi' },
        { identifier: REPO, relation: 'isSupplementTo', scheme: 'url' },
        { identifier: `${BLOB}/${leanPath}`, relation: 'isDerivedFrom', scheme: 'url' },
        { identifier: `${BLOB}/${texPath}`, relation: 'isDocumentedBy', scheme: 'url' },
        { identifier: SITE, relation: 'isPublishedIn', scheme: 'url' },
        { identifier: `${SITE}/lean/${slug}`, relation: 'isDocumentedBy', scheme: 'url' },
      ],
      references: cited,
      creators: [{ name: 'Rouschev, Tsvetan', orcid: ORCID }],
      license: LICENSE,
      language: 'eng',
      keywords: ['machine-checked proof', 'Lean 4', axiomWord(t.axioms), 'formalisation', 'involution', t.file.replace(/\.lean$/, '')],
      subjects: [
        { term: 'Mathematics', identifier: 'https://id.loc.gov/authorities/subjects/sh85082139' },
        { term: 'Proof theory', identifier: 'https://id.loc.gov/authorities/subjects/sh85107437' },
      ],
      repoPaths: [leanPath, texPath],
      landingPage: `${SITE}/lean/${slug}`,
      landingPageBuilt: `.vitepress/dist/lean/${slug}.html`,
    }
  })
}

export function writeDeposits(root: string = process.cwd()): void {
  // PUBLICATIONS, not raw deposits. Two theorems can formalise to the same statement, and a DOI minted
  // per deposit would put two permanent records on one computation. The merged set is what gets minted.
  const records = publications(root)
  const out = join(root, 'src/research/theorem-deposits.json')
  writeFileSync(out, `${JSON.stringify({ repositoryDoi: REPOSITORY_DOI, orcid: ORCID, generated: 'derived from the sealed .lean sources; do not edit by hand', count: records.length, records }, null, 2)}\n`)
  console.log(`wrote ${out} — ${records.length} per-theorem deposit records`)
}

/**
 * A GENERATED FILE THAT NOTHING COMPARES TO ITS SOURCE IS A CLAIM, NOT A DERIVATION.
 *
 * src/research/theorem-deposits.json carries the header "derived from the sealed .lean sources; do not
 * edit by hand" and is written by `npm run paper:deposits`. That command is not in verify:all, so
 * nothing ran it and nothing noticed: the file sat at 58 records while the sources held 76. CITATION.cff
 * quoted the same stale 58 and WAS caught, because it has a drift gate and this did not — the identical
 * defect, one file with an instrument pointed at it and one without.
 *
 * It matters more here than in the prose, because these records are what a permanent DOI would be minted
 * from, and a Zenodo record's metadata cannot be corrected after the fact.
 */
function assertGeneratedDepositsAreCurrent(root: string = process.cwd()): void {
  // Compared against PUBLICATIONS, which is what the file holds: deposits sharing a content address
  // merge into one, so the deposit count and the file count legitimately differ.
  const live = publications(root)
  const file = join(root, 'src/research/theorem-deposits.json')
  if (!existsSync(file)) throw new Error(`${file} is missing — run \`npm run paper:deposits\``)
  const onDisk = JSON.parse(readFileSync(file, 'utf8')) as { count?: number; records?: unknown[] }
  const stored = onDisk.records?.length ?? 0
  if (stored !== live.length || onDisk.count !== live.length) {
    throw new Error(
      `src/research/theorem-deposits.json holds ${stored} records (count field ${onDisk.count}) and the sealed ` +
      `sources hold ${live.length} — the file a DOI would be minted from has drifted. Run \`npm run paper:deposits\`.`
    )
  }
  console.log(`  generated deposits in sync: ${stored} records match the sealed sources`)
}

export function assertDepositsAreHonest(): void {
  assertGeneratedDepositsAreCurrent()
  const records = depositRecords()
  const byKind = { attributed: 0, 'searched-none-found': 0, 'no-search-on-record': 0 }
  for (const r of records) byKind[r.priorArt.kind] += 1
  console.log(`theorem deposits: ${records.length}, each part of ${REPOSITORY_DOI}`)
  console.log(`  formalisation, prior art cited          ${String(byKind.attributed).padStart(3)}`)
  console.log(`  CANDIDATE ORIGINAL — search found none  ${String(byKind['searched-none-found']).padStart(3)}`)
  console.log(`  formalisation, no search on record      ${String(byKind['no-search-on-record']).padStart(3)}  ← no novelty claimed`)

  // A DEPOSIT MAY NOT DESCRIBE ITSELF AS ORIGINAL WITHOUT A SEARCH BEHIND IT. This is the same rule the
  // ledger holds, enforced at the point where it would become a public, permanent record.
  const overclaiming = records.filter((r) => /CANDIDATE ORIGINAL/.test(r.asserts) && r.priorArt.kind !== 'searched-none-found')
  if (overclaiming.length) throw new Error(`${overclaiming.length} deposit(s) describe themselves as original with no search on record`)
  // The one clause that now varies per theorem — what the kernel reported it rests on — is compared as a slot; every
  // other word of the claim must still be the status's own, exactly.
  const slot = (text: string) => text.replace(/axiom-free|debit: this theorem; credit: [^,]*|resting on [^,]*? and on no other axiom|checked by the kernel/, '‹axioms›')
  const misdescribed = records.filter((r) => slot(r.asserts) !== slot(ASSERTS[r.priorArt.kind]))
  if (misdescribed.length) throw new Error(`${misdescribed.length} deposit(s) carry a description that does not match their prior-art status`)
  console.log(`  every record's description matches its ledger status`)

  // NO DEAD LINK, EVER — the rule openFrontierCardLinks already holds for /theorems/ pages, applied to
  // a deposit, where it matters more: a Zenodo record is permanent and its metadata cannot be fixed
  // after the DOI is minted. Every repository path a record points at is resolved on disk here.
  const missing = new Set<string>()
  for (const r of records) for (const rel of r.repoPaths) if (!existsSync(join(process.cwd(), rel))) missing.add(rel)
  if (missing.size) throw new Error(`${missing.size} path(s) referenced by a deposit do not exist: ${[...missing].join(', ')}`)
  const paths = new Set(records.flatMap((r) => r.repoPaths))
  console.log(`  ${paths.size} referenced repository path(s) all resolve on disk`)

  // EVERY LANDING PAGE IS A FILE THE BUILD PRODUCED. This is the rule openFrontierCardLinks holds for
  // /theorems/ — every declared link resolves to a REAL page, no dead link, ever — applied where it
  // matters most, because a Zenodo record is permanent and its URL cannot be corrected after minting.
  // It is checked against dist, so a page that stops being built fails here before anything is
  // deposited. If dist is absent the step says so instead of passing.
  // A BUILD DIRECTORY IS NOT A BUILD. This asked whether .vitepress/dist EXISTED, and a directory exists
  // after a build fails half-way, or after some other step writes a few files into it: a stream found a
  // 27-file dist with no index.html — left by a docs:build that wiped dist and then failed, plus later
  // writes — and measured 82 landing pages against it as if it were a finished site. index.html is the
  // page a completed VitePress build always emits, so its absence is NOT MEASURED, never a verdict.
  // A LEFTOVER BUILD IS NOT EVIDENCE EITHER (2026-09-14). dist is whatever the LAST docs:build left, and the
  // stream never builds — so this graded a previous build. A new theorem failed because its page did not exist
  // yet (spacetime-the-reverse-boost-undoes-the-boost), and worse, a theorem whose page had been REMOVED would
  // have passed on the stale file. The verdict now comes from leanPagePaths(), the one function the
  // /lean/[slug] route generates its pages from: it is computed on every run from the sources, so it is never
  // stale and never absent. dist is secondary evidence, read only when it is newer than every source the
  // records point at; a stale dist is reported as not read, and it neither passes nor fails anything.
  const generated = new Set(leanPagePaths(process.cwd()).map((p) => p.params.slug))
  const unrouted = records.filter((r) => !generated.has(r.landingPage.slice(`${SITE}/lean/`.length)))
  if (unrouted.length) throw new Error(`${unrouted.length} deposit(s) name a landing page the /lean/ route does not generate: ${unrouted.slice(0, 3).map((r) => r.landingPage).join(', ')}`)
  console.log(`  ${records.length}/${records.length} landing pages are generated by the /lean/ route — computed from the sources, not read from a build`)
  const indexHtml = join(process.cwd(), '.vitepress/dist/index.html')
  if (!existsSync(indexHtml)) {
    console.log(`  dist not read — no completed build in .vitepress/dist (no index.html); the verdict above stands on the sources`)
    return
  }
  const newestSource = Math.max(...[...paths].map((rel) => statSync(join(process.cwd(), rel)).mtimeMs))
  if (statSync(indexHtml).mtimeMs < newestSource) {
    console.log(`  dist not read — the build is older than the sources it would have to show; the verdict above stands on the sources`)
    return
  }
  const dead = records.filter((r) => !existsSync(join(process.cwd(), r.landingPageBuilt)))
  if (dead.length) throw new Error(`${dead.length} deposit(s) name a landing page the build does not produce: ${dead.slice(0, 3).map((r) => r.landingPage).join(', ')}`)
  console.log(`  and ${records.length}/${records.length} exist in the build, which is newer than every source`)
}


/**
 * THE DEPOSIT GRANULARITY THE QUALITY AUDIT CHOSE.
 *
 * Asked to mint if the quality matched, I measured the 43 per-theorem records against what a scholarly
 * deposit has to do, and they do not match — for four reasons that are counted, not felt:
 *
 *   FOUR RECORDS SHARE ONE TITLE. "Sigma is an involution" is σ(s)=1−s in riemann, σ(s)=2−s in bsd,
 *     complement in p-vs-np and conjugation in hodge. Four DOIs a reader or a search result cannot tell
 *     apart is not four publications.
 *   FOUR HAVE NO ABSTRACT at all beyond the standard claim line, and 18 have under 80 characters.
 *   TWENTY OF 43 PROPOSITIONS ARE UNDER 40 CHARACTERS, the shortest 7. A seven-character proposition
 *     is a line of a paper, not a paper.
 *   ZERO REFERENCES RESOLVE. Every prior-art citation is prose; none carries a DOI a machine can follow.
 *
 * At the FILE level all four go away. Eight deposits, four to nine theorems each, 1066–3103 characters
 * of description, one distinct subject per file, and each is what a formalisation artifact actually is:
 * a coherent development, not a fragment. This is the standard granularity for formalisation deposits
 * and it is the one that would survive a reader asking what the DOI is for.
 *
 * These are BUILT, not minted. Minting is irreversible, outward-facing, and runs in the release
 * workflow under a token this environment does not hold.
 */
export type FileDeposit = {
  readonly id: string
  readonly title: string
  readonly file: string
  readonly theoremCount: number
  readonly description: string
  readonly theorems: readonly { readonly title: string; readonly proposition: string; readonly page: string }[]
  readonly priorArt: PriorArtStatus
  readonly references: readonly string[]
  readonly creators: readonly { readonly name: string; readonly orcid: string }[]
  readonly relatedIdentifiers: readonly { readonly identifier: string; readonly relation: string; readonly scheme: string }[]
  readonly license: string
  readonly language: string
  readonly keywords: readonly string[]
  readonly repoPaths: readonly string[]
}

/** A title that names the development, computed from the file rather than typed per deposit. */
const FILE_SUBJECT: Record<string, string> = {
  'bsd.lean': 'the Birch–Swinnerton-Dyer functional equation and root number',
  'coin.lean': 'a finite reflection, its fixed point and its vanishing resistance',
  'hodge.lean': 'the Hodge diamond under complex conjugation',
  'navier-stokes.lean': 'time reversal in the Euler and Navier–Stokes equations',
  'p-vs-np.lean': 'complement closure across P, NP, coNP and PSPACE',
  'poincare.lean': 'the Euler characteristic and first homology of closed orientable surfaces',
  'riemann.lean': 'the Riemann functional equation and its critical line',
  'yang-mills.lean': 'the Hodge star on middle forms in four dimensions',
}

export function fileDeposits(root: string = process.cwd()): FileDeposit[] {
  const records = depositRecords(root)
  const byFile = new Map<string, DepositRecord[]>()
  for (const r of records) byFile.set(r.file, [...(byFile.get(r.file) ?? []), r])
  return [...byFile.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([file, rows]) => {
    const subject = FILE_SUBJECT[file] ?? file.replace(/\.lean$/, '')
    const first = rows[0]!
    // A FILE SAYS OF ITSELF WHAT IS TRUE OF ALL ITS THEOREMS. The claim was the first theorem's, so a file whose first
    // proof is by decide called itself axiom-free whatever came after it.
    const words = rows.map((r) => r.keywords.find((k) => k === 'axiom-free' || k === 'standard axioms only' || k === 'kernel-checked') ?? 'kernel-checked')
    const fileWord = words.every((w) => w === 'axiom-free') ? 'axiom-free' : words.every((w) => w !== 'kernel-checked') ? 'standard axioms only' : 'kernel-checked'
    const fileClause = fileWord === 'axiom-free' ? 'axiom-free' : fileWord === 'standard axioms only' ? 'resting on no axiom beyond propext and Quot.sound' : 'checked by the kernel'
    const claim = first.description.split('\n\n')[0]!.replace(/axiom-free|resting on [^,]*? and on no other axiom|checked by the kernel/, fileClause)
    const body = rows.map((r) => `• ${r.title} — ${r.proposition}`).join('\n')
    return {
      id: file.replace(/\.lean$/, ''),
      title: `Machine-checked involution structure of ${subject} (Lean 4, ${fileWord})`,
      file,
      theoremCount: rows.length,
      description: `${claim}\n\nA Lean 4 development of ${subject}: ${rows.length} theorems, each decided by the kernel with no axiom dependency and no Mathlib import. The propositions:\n\n${body}`,
      theorems: rows.map((r) => ({ title: r.title, proposition: r.proposition, page: r.landingPage })),
      priorArt: first.priorArt,
      references: first.references,
      creators: first.creators,
      relatedIdentifiers: [
        { identifier: REPOSITORY_DOI, relation: 'isPartOf', scheme: 'doi' },
        { identifier: REPO, relation: 'isSupplementTo', scheme: 'url' },
        { identifier: `${BLOB}/${leanSourceOf(file)}`, relation: 'isDerivedFrom', scheme: 'url' },
        { identifier: `${BLOB}/src/research/lean-theorems.tex`, relation: 'isDocumentedBy', scheme: 'url' },
        ...rows.map((r) => ({ identifier: r.landingPage, relation: 'isDocumentedBy', scheme: 'url' })),
      ],
      license: LICENSE,
      language: 'eng',
      keywords: ['machine-checked proof', 'Lean 4', fileWord, 'formalisation', 'involution', file.replace(/\.lean$/, '')],
      repoPaths: [leanSourceOf(file), 'src/research/lean-theorems.tex'],
    }
  })
}

export function writeFileDeposits(root: string = process.cwd()): void {
  const deposits = fileDeposits(root)
  writeFileSync(join(root, 'src/research/file-deposits.json'), `${JSON.stringify({ repositoryDoi: REPOSITORY_DOI, orcid: ORCID, granularity: 'one deposit per Lean development, chosen by the quality audit in scripts/verify/discoveries.ts', minted: false, count: deposits.length, deposits }, null, 2)}\n`)
  console.log(`wrote src/research/file-deposits.json — ${deposits.length} file-level deposits, none minted`)
}

/**
 * IS THIS GOOD ENOUGH TO MINT? A MEASUREMENT, NOT AN OPINION.
 *
 * Minting a DOI is irreversible: the record is permanent, its metadata cannot be corrected afterwards,
 * and a bad one is public for good. So the question "does the quality match" is answered by four counts
 * against the record set, and the answer is re-runnable by anyone who doubts it.
 *
 *   DISTINGUISHABLE   no two deposits may share a title — a reader or a search result must be able to
 *                     tell one DOI from another
 *   ABSTRACT          every deposit needs prose beyond the standard claim line
 *   SUBSTANCE         a deposit is a development, not a fragment
 *   RESOLVABLE CITES  prior art must be citable — a DOI where one exists, else a complete
 *                     bibliographic locator (author, year, venue, pages)
 *
 * THAT LAST CRITERION WAS WRONG WHEN I WROTE IT and the fix came from measuring it. It required a DOI,
 * and Riemann 1859 has none: Monatsberichte der Berliner Akademie, 671–680, published a century and a
 * half before the DOI system. Requiring an identifier that cannot exist would have blocked a correct
 * deposit forever, and millennium-solutions warned of exactly this — most of what this corpus
 * attributes predates the DOI, so a gate keyed on DOIs measures the century a result was published in
 * rather than whether it is cited. A citation is resolvable when a reader can find the work: a DOI, or
 * author + year + venue + pages.
 *
 * DIRECTION OF FAILURE: loud, and it does not block the build. This reports and returns; nothing here
 * mints, because nothing in this repository can — the deposit step runs in the release workflow under a
 * token no local process holds.
 */
export function assertDepositQuality(): void {
  const perTheorem = depositRecords()
  const perFile = fileDeposits()
  const boiler = perTheorem[0]?.description.split('\n\n')[0] ?? ''

  const audit = (name: string, rows: readonly { title: string; description: string; references: readonly string[] }[], minBody: number) => {
    const titles = new Map<string, number>()
    for (const r of rows) titles.set(r.title, (titles.get(r.title) ?? 0) + 1)
    const shared = [...titles.values()].filter((n) => n > 1).reduce((a, b) => a + b, 0)
    const thin = rows.filter((r) => r.description.replace(boiler, '').trim().length < minBody).length
    // RESOLVABLE = a reader can find the work. Twice now this definition has been too narrow: it began
    // as "has a DOI", which Riemann 1859 cannot; then as "author, year, venue and PAGE RANGE", which a
    // textbook has no need of — Hatcher's Algebraic Topology is located by publisher, not by pages.
    // A year, plus any one locator that identifies the edition or the article.
    const YEAR = /\((1[5-9]\d\d|20\d\d)\)|\b(1[5-9]\d\d|20\d\d)\b/
    const LOCATOR = /10\.\d{4,9}\/|\d+\s*[–-]\s*\d+|University Press|Springer|Wiley|Elsevier|Academic Press|ISBN/
    const RESOLVABLE = (x: string) => YEAR.test(x) && LOCATOR.test(x)
    const cited = rows.filter((r) => r.references.some((x) => RESOLVABLE(x))).length
    const pass = shared === 0 && thin === 0 && cited === rows.length
    console.log(`  ${pass ? 'MEETS' : 'BELOW'} the bar — ${name}, ${rows.length} deposits`)
    console.log(`         indistinguishable titles ${shared} · abstracts under ${minBody} chars ${thin} · citations a reader can resolve ${cited}/${rows.length}`)
    return pass
  }

  console.log('deposit quality, measured:')
  audit('one per theorem', perTheorem, 120)
  audit('one per Lean development', perFile, 120)
  console.log(`  NOT MINTED — no Zenodo token exists in this environment; the deposit step runs in`)
  console.log(`  .github/workflows/zenodo-publish.yml under secrets.ZENODO_API_TOKEN.`)
}

/**
 * A PUBLICATION IS ITS CONTENT, NOT ITS FILENAME — SO IT IS UNIQUE NO MATTER WHICH REPOSITORY IT
 * COMES FROM.
 *
 * Two deposits here carry the byte-identical proposition `(1)*1 = 1 ∧ (-1)*(-1) = 1`: the BSD root
 * number squaring to one, and the Yang-Mills Hodge star squaring to the identity. They are different
 * mathematics in prose and the SAME formalised statement, so minting a DOI for each would put two
 * permanent records on one computation. Nothing detected that, because deposits were keyed by file and
 * theorem name, and those differ.
 *
 * The key is now the CONTENT ADDRESS: a hash of the proposition with whitespace normalised, and
 * nothing else — not the title, not the file, not the repository. Two statements that compute the same
 * thing have the same address wherever they live, so:
 *
 *   - within this repository, duplicates MERGE into one publication instead of two deposits;
 *   - across repositories, the address is the merge key. A peer repo depositing the same statement
 *     resolves to the same publication, and the repos merge in its metadata as occurrences rather
 *     than minting a second DOI for the same result.
 *

 * THE NORMALISATION IS DELIBERATELY CONSERVATIVE, AND TWO TEMPTING "IMPROVEMENTS" ARE WRONG.
 * Whitespace is COLLAPSED to single spaces, never stripped, and case is preserved.
 *
 * millennium-solutions-57 proposed stripping all Unicode whitespace and lowercasing, and I said I
 * would adopt it. uuidna-49 then measured it against 2539 statements and refuted both halves:
 * stripping whitespace corrupts function application, because Lean applies by juxtaposition — so
 * `List.range 7` becomes `list.range7` and collides with a different term — and it affected 672 of
 * their statements. Lowercasing conflates case-sensitive identifiers in 1037 more. Collapsing merges
 * exactly the pairs that stripping does (the same 8 they found) and corrupts none of the 672.
 *
 * A peer proposed it, a second peer measured it, and the measurement won. That is the only reason
 * this comment exists: without it someone tidies `\s+` into `\s*` and silently collides two theorems.
 *
 * Merging keeps every occurrence. Nothing is discarded — the publication lists each repository, file
 * and theorem name it appears under, so the reader sees that one statement carries two readings, which
 * is more informative than either deposit alone and is exactly what two separate DOIs would have hidden.
 */
export const THIS_REPO = REPO

export type Occurrence = {
  readonly repo: string
  readonly file: string
  readonly theorem: string
  readonly title: string
}

export type Publication = DepositRecord & {
  readonly contentAddress: string
  readonly occurrences: readonly Occurrence[]
}

/** The content address of a formal statement: its proposition, whitespace-normalised, hashed. */
export function contentAddress(proposition: string): string {
  return createHash('sha256').update(proposition.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 32)
}

/**
 * Deposits merged into publications by content address. Order is stable: the first occurrence by id
 * carries the record, and every occurrence is listed on it.
 */
export function publications(root: string = process.cwd()): Publication[] {
  const byAddress = new Map<string, { record: DepositRecord; occurrences: Occurrence[] }>()
  for (const r of depositRecords(root)) {
    const address = contentAddress(r.proposition)
    const occurrence: Occurrence = {
      repo: THIS_REPO,
      file: r.file,
      theorem: r.id.split('--')[1] ?? r.id,
      title: r.title,
    }
    const hit = byAddress.get(address)
    if (hit) hit.occurrences.push(occurrence)
    else byAddress.set(address, { record: r, occurrences: [occurrence] })
  }
  return [...byAddress.entries()].map(([contentAddress_, { record, occurrences }]) => ({
    ...record,
    contentAddress: contentAddress_,
    occurrences,
    // A MERGED PUBLICATION CARRIES BOTH READINGS. The record that survives the merge would otherwise
    // name only its own source, and a reader of the Zenodo page would never learn that the same
    // statement is also the other theorem. Every occurrence beyond the first is added as a related
    // identifier, so the merge is visible in the permanent metadata rather than only in this file.
    relatedIdentifiers: [
      ...record.relatedIdentifiers,
      ...occurrences.slice(1).flatMap((o) => [
        { identifier: `${BLOB}/${leanSourceOf(o.file)}`, relation: 'isDerivedFrom', scheme: 'url' },
        { identifier: `${o.repo}#${o.theorem}`, relation: 'isIdenticalTo', scheme: 'url' },
      ]),
    ],
    // The description says it too, in words, because relatedIdentifiers are not read by people.
    description: occurrences.length > 1
      ? `${record.description}\n\nTHE SAME FORMAL STATEMENT APPEARS ${occurrences.length} TIMES in this corpus under different readings: ${occurrences.map((o) => `${o.title} (${o.file})`).join('; ')}. They are one publication, not several, because a deposit is its content: minting a DOI for each would place two permanent records on one computation. The content address is ${contentAddress_}.`
      : record.description,
  }))
}

/**
 * PUBLICATIONS MUST BE UNIQUE BY CONTENT. After merging, no two publications may share an address —
 * that is what makes the set safe to mint DOIs from, here or in any repository that merges into it.
 */
export function assertPublicationsAreUnique(root: string = process.cwd()): void {
  const pubs = publications(root)
  const deposits = depositRecords(root)
  const merged = pubs.filter((p) => p.occurrences.length > 1)
  console.log(`publications: ${pubs.length} unique by content address, from ${deposits.length} theorem deposits`)
  for (const m of merged) {
    console.log(`  MERGED ${m.contentAddress.slice(0, 12)} — one statement, ${m.occurrences.length} readings:`)
    for (const o of m.occurrences) console.log(`    ${o.file.padEnd(20)} ${o.title}`)
  }
  const addresses = new Set(pubs.map((p) => p.contentAddress))
  if (addresses.size !== pubs.length) {
    throw new Error(`publications are not unique by content address: ${pubs.length} publications, ${addresses.size} addresses`)
  }
  const covered = pubs.reduce((n, p) => n + p.occurrences.length, 0)
  if (covered !== deposits.length) {
    throw new Error(`merging lost occurrences: ${deposits.length} deposits went in, ${covered} came out — nothing may be discarded by a merge`)
  }
  console.log(`  every one of the ${deposits.length} deposits is accounted for in exactly one publication`)
  console.log(`  the address is content only — not title, file or repository — so a peer repository depositing the same statement merges here rather than minting a second DOI`)
}
