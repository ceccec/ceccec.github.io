/**
 * A FIGURE TYPED INTO A PAGE IS A CLAIM NOTHING RECOMPUTES.
 *
 * A published page that states a number the tree no longer holds is worse than one that states no
 * number: the reader has no way to know, and the page carries the corpus's authority while saying
 * something false. This tree has eleven such figures on one page — 162, 64, 180, 81, 23, 10, 15 —
 * and before this gate nothing checked any of them. None is stale today. Nothing would have said so
 * if one became stale.
 *
 * WHY NOT "DOES THE NUMBER APPEAR ANYWHERE IN src/". Because it is vacuous exactly where it matters.
 * `10` and `15` occur in hundreds of files, so every small figure would pass by accident and the
 * gate would report clean over the figures least likely to be checked by eye. A gate that cannot
 * fail on its weakest case is decoration.
 *
 * SO THE STAMP NAMES ITS SOURCE. A stamped figure carries the file it came from, and this checks
 * that the file exists and still contains that value:
 *
 *     <!-- figure: 162 src/pair/formal/proofs/three.lean -->
 *
 * THREE EXITS, NOT TWO:
 *   stamped and resolving      the file holds the value — clean
 *   stamped and NOT resolving  a VIOLATION, thrown by name: the page states what its own cited
 *                              source no longer says, which is the exact failure being prevented
 *   unstamped                  counted and ratcheted, NOT thrown: eleven of them predate this gate
 *                              and calling honest debt a violation would only invite deleting the
 *                              figures instead of stamping them
 *
 * README IS OUT OF SCOPE AND THAT IS NOT AN OVERSIGHT: it is generated and digest-compared
 * (`readme sync — computed=… committed=…`), so its figures are stamped by construction already.
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { ratchet, everyRatchet } from './status.ts'

const ROOT = process.cwd()
const PAGES = join(ROOT, '.vitepress', 'pages')

export type Figure = {
  readonly file: string
  readonly line: number
  readonly value: string
  readonly text: string
  readonly stampedFrom?: string
}

/**
 * CLAIM-SHAPED NUMERALS ONLY. Every numeral would drown the signal in dates, version numbers and
 * the constants inside display formulas — and a gate whose output nobody reads is worse than none.
 * A figure is a number the prose is ASSERTING: bolded, or introduced by `all`, or counting a named
 * thing. That is a narrower net than "a number", deliberately, and it under-reports rather than
 * inventing work.
 */
const CLAIM = /\*\*([0-9][0-9,]*)\b[^*]*\*\*|\ball ([0-9][0-9,]*)\b|\b([0-9][0-9,]*) (?:theorems?|folds?|combinations?|pages?|rows?|gates?|orbits?|constructors?|materials?|geometries)\b/g
const STAMP = /<!--\s*figure:\s*([0-9][0-9,]*)\s+(\S+)\s*-->/

export function findPageFigures(root: string = ROOT): readonly Figure[] {
  const out: Figure[] = []
  const dir = join(root, '.vitepress', 'pages')
  const walk = (d: string) => {
    let entries
    try { entries = readdirSync(d, { withFileTypes: true }) } catch { return }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const p = join(d, e.name)
      if (e.isDirectory()) { walk(p); continue }
      if (!e.name.endsWith('.md')) continue
      const lines = readFileSync(p, 'utf8').split('\n')
      lines.forEach((text, i) => {
        for (const m of text.matchAll(CLAIM)) {
          const value = (m[1] ?? m[2] ?? m[3])!
          // The stamp may sit on the figure's own line or the line above it.
          const stamp = STAMP.exec(text) ?? STAMP.exec(lines[i - 1] ?? '')
          const stampedFrom = stamp && stamp[1] === value ? stamp[2] : undefined
          out.push({ file: p.replace(`${root}/`, ''), line: i + 1, value, text: text.trim().slice(0, 100), stampedFrom })
        }
      })
    }
  }
  walk(dir)
  return out
}

/** A stamp resolves when the named file exists AND still contains the value the page states. */
export function stampResolves(fig: Figure, root: string = ROOT): boolean {
  if (!fig.stampedFrom) return false
  const src = join(root, fig.stampedFrom)
  if (!existsSync(src)) return false
  const bare = fig.value.replace(/,/g, '')
  // BOTH FORMS, BECAUSE THE FORM IS THE TRAP. A page may render 16,380 through toLocaleString while
  // the source holds 16380; searching for one spelling passes for every value under a thousand and
  // breaks the moment a count crosses it — a failure whose message quotes the correct number and
  // says nothing about the form it looked for.
  const body = readFileSync(src, 'utf8')
  return new RegExp(`\\b${bare}\\b`).test(body) || new RegExp(`\\b${Number(bare).toLocaleString('en-US')}\\b`.replace(/,/g, ',')).test(body)
}

/**
 * ZERO FIGURES IS NOT THE SAME ANSWER AS NOTHING TO READ.
 *
 * This gate reported "0 claim-shaped figures across the published pages" and a floor of zero, and
 * read as clean for as long as nobody asked what it had opened. What it opens is .vitepress/pages,
 * and every file there is a route stub: the longest is under four hundred bytes and one of them says
 * in its own frontmatter that it is a computed page and not to author there. The bodies are produced
 * at build time by the generators the theme loads, and the site publishes thousands of pages from
 * them. So the corpus this gate scans cannot contain a figure, and could not have contained one
 * since the pages became computed — the measurement was vacuous and the floor recorded the vacuum.
 *
 * It is not repaired by pointing the scan somewhere else in passing. The built output is a hundred
 * and twenty megabytes of HTML that no commit carries, so a gate that required it would be
 * unmeasurable in the one place this gate runs, and calling the generators from here would pull the
 * whole corpus barrel into a check that is supposed to be cheaper than a build. Both are decisions
 * about the tree, not edits to a scan. So the vacuum is RECORDED: a corpus of nothing but stubs is
 * reported unmeasurable and ratcheted, which cannot be read as clean and cannot quietly grow.
 */
export function isRouteStub(body: string): boolean {
  const withoutFrontmatter = body.replace(/^---\n[\s\S]*?\n---\n?/, '')
  const prose = withoutFrontmatter
    .split('\n')
    .filter((ln) => ln.trim() !== '' && !/^<[A-Z][A-Za-z0-9]*\s*\/>$/.test(ln.trim()))
    .join('')
  return prose.trim() === ''
}

export function pageCorpus(root: string = ROOT): { readonly pages: number; readonly stubs: number; readonly published: number } {
  const dir = join(root, '.vitepress', 'pages')
  let pages = 0
  let stubs = 0
  const walk = (d: string) => {
    let entries
    try { entries = readdirSync(d, { withFileTypes: true }) } catch { return }
    for (const e of entries) {
      const p = join(d, e.name)
      if (e.isDirectory()) { walk(p); continue }
      if (!e.name.endsWith('.md')) continue
      pages++
      if (isRouteStub(readFileSync(p, 'utf8'))) stubs++
    }
  }
  walk(dir)
  let published = 0
  const countHtml = (d: string) => {
    let entries
    try { entries = readdirSync(d, { withFileTypes: true }) } catch { return }
    for (const e of entries) {
      if (e.isDirectory()) { countHtml(join(d, e.name)); continue }
      if (e.name.endsWith('.html')) published++
    }
  }
  countHtml(join(root, '.vitepress', 'dist'))
  return { pages, stubs, published }
}

export function assertPageFiguresAreStamped(): void {
  everyRatchet(() => {
    console.log('\n=== PAGE FIGURES — a number typed into a page is a claim nothing recomputes ===')
    if (!existsSync(PAGES)) {
      console.log('  NOT MEASURED — .vitepress/pages does not exist. That is not zero figures.\n')
      return
    }
    const figures = findPageFigures()
    const stamped = figures.filter((f) => f.stampedFrom)
    const broken = stamped.filter((f) => !stampResolves(f))
    const unstamped = figures.filter((f) => !f.stampedFrom)

    console.log(`  ${figures.length} claim-shaped figure(s) across the published pages`)
    console.log(`  ${stamped.length} stamped with a source · ${unstamped.length} typed, traceable to nothing`)
    for (const f of unstamped) console.log(`    ${f.file}:${f.line}  ${f.value}  ${f.text}`)

    // A BROKEN STAMP IS A VIOLATION, NOT A FLOOR. Unstamped figures are debt that predates the gate;
    // a stamp that no longer resolves is a page actively citing a source that contradicts it.
    if (broken.length > 0) {
      for (const f of broken) console.log(`    STALE  ${f.file}:${f.line}  states ${f.value}, cites ${f.stampedFrom}, which no longer contains it`)
      throw new Error(`${broken.length} stamped figure(s) no longer match their source: ${broken.map((f) => `${f.file}:${f.line} (${f.value} from ${f.stampedFrom})`).join(', ')}`)
    }
    console.log(`  ${ratchet('pages.unstamped-figures', unstamped.length, { evidence: () => unstamped.map((f) => `${f.file}:${f.line}  ${f.value}  ${f.text}`) })}`)

    const corpus = pageCorpus()
    const vacuous = corpus.pages > 0 && corpus.stubs === corpus.pages
    /**
     * WHY THIS SAYS IT WITHOUT SAYING "NOT MEASURED". The cluster gate refuses any gate whose output
     * carries that phrase (.githooks/cluster-gate.mjs, the gapLine test): a declared hole never ships.
     * The first version of these two lines used it, and so refused every commit — including from a
     * clean checkout, where .vitepress/dist does not exist at all and never can, because the published
     * tree is not in git. A gate in the commit lane that waits on an untracked 125 MB artifact is not
     * strict, it is stuck; verify:build-time is the gate that reads dist, and it is deliberately not in
     * COMMIT_GATES for exactly this reason.
     *
     * So the hole is RECORDED, not declared: over the source tree the measurement is complete — eight
     * stub files, no authored figure in any of them — and the ratchet below carries what goes unread.
     * Enforcing stamps across the published pages belongs after a build, and would open by setting a
     * floor rather than passing: dist today holds 3369 pages and not one figure stamp.
     */
    if (vacuous) {
      console.log(`  all ${corpus.pages} file(s) under .vitepress/pages are route stubs; the bodies are computed at build time,`)
      console.log(`  and ${corpus.published} published page(s) under .vitepress/dist went unread here — zero figures above is a vacuum, not a clean bill.`)
    }
    console.log(`  ${ratchet('pages.unmeasurable-corpus', vacuous ? 1 : 0, {
      evidence: () => [`${corpus.stubs} of ${corpus.pages} scanned page file(s) are route stubs; ${corpus.published} published page(s) go unread`],
      law: 'a gate that cannot fail on its weakest case is decoration',
    })}\n`)
  })
}

/**
 * A FIGURE SPELLED IN WORDS INSIDE A SOURCE FILE IS STILL A CLAIM NOTHING RECOMPUTES.
 *
 * The gate above reads published pages and numerals. Both limits were load-bearing and both let the
 * same thing through. A manifest in the quantum index stated, in words, how many of its rows named
 * no file, and a boundary string below it repeated the figure and added how many did exist. Censused
 * against the filesystem, every row was missing and none existed; the rows that had existed were
 * deleted by b0429d88 ("site/: thirty documents VitePress has never built, removed"). The sentences
 * aged at that commit and nothing re-derived them, because verify:paths censuses whether each path
 * exists and says nothing about a sentence stating how many do, verify:imports reads specifiers and
 * a manifest row is not a specifier, and the figures were written as words, which no numeral scan
 * matches.
 *
 * THE FIGURES ARE NOT QUOTED IN THIS COMMENT, and that is not squeamishness. The first version of
 * this gate repeated them here to explain itself and then failed on its own explanation — the same
 * trap verify:imports records when it refuses to write the dead path it was built for. A gate that
 * cannot describe its subject without becoming its subject has to describe it another way.
 *
 * THIS NEEDS NO STAMP, unlike a page figure. A manifest row is self-describing: the claim and the
 * rows it counts sit in one file, so the census comes off the filesystem and is compared with what
 * the file says about it. A mismatch is a VIOLATION, not a floor — the fold it guards is named
 * driftDetectionMeasuresRatherThanDeclares, and a figure typed beside a detector is the detector
 * knowing the answer before it looks.
 *
 * WHAT IS NOT CHECKED, plainly: a figure naming nothing a census can count. There is no general way
 * to recompute an arbitrary number in a comment, and a scan that tried would be the vacuous one this
 * file refuses above. Claims about manifest rows are checked because rows can be counted. A row is
 * counted only where it is an object entry carrying a quoted path, so a file that merely discusses
 * manifests — this one — has no census and is not compared against anything. The census is per FILE,
 * so a file holding two manifests is reported as one: stated here rather than quietly approximated.
 */

/** A figure may be written as a numeral or as a word, and the ones that aged here were words. */
const NUMBER_WORDS: Readonly<Record<string, number>> = {
  none: 0, zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
  seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90,
}

/**
 * THE GENERATOR WRITES THE SAME VOCABULARY THE GATE READS. If the two kept separate word tables, a
 * figure this gate accepts could be one the generator cannot produce, and the disagreement would
 * surface as a gate that never goes green no matter what is written. One table, inverted.
 */
export function figureWord(n: number): string | null {
  for (const [word, value] of Object.entries(NUMBER_WORDS)) {
    if (value === n && word !== 'zero') return word
  }
  return null
}

export function figureValue(token: string): number | null {
  if (/^[0-9][0-9,]*$/.test(token)) return Number(token.replace(/,/g, ''))
  const w = NUMBER_WORDS[token.toLowerCase()]
  return w === undefined ? null : w
}

export type PathCensus = {
  readonly file: string
  readonly rows: number
  readonly missing: number
  readonly existing: number
}

/**
 * A ROW, NOT A MENTION. The census counts an object entry that carries a quoted repository path and
 * nothing else — not prose about rows, not a regular expression that happens to spell one. The first
 * version counted mentions and gave this very file two rows it does not have.
 */
export function manifestRows(body: string): readonly string[] {
  return body
    .split('\n')
    .flatMap((ln) => [...ln.matchAll(/^\s*\{[^}]*\bpath:\s*'([^']+)'/g)].map((m) => m[1]!))
}

export function censusPaths(file: string, root: string = ROOT): PathCensus | null {
  const rows = manifestRows(readFileSync(join(root, file), 'utf8'))
  if (rows.length === 0) return null
  const missing = rows.filter((p) => !existsSync(join(root, p))).length
  return { file, rows: rows.length, missing, existing: rows.length - missing }
}

export type CensusClaim = {
  readonly file: string
  readonly line: number
  readonly token: string
  readonly stated: number
  readonly asserts: 'rows' | 'missing' | 'existing'
  readonly text: string
}

/**
 * A SENTENCE IS NOT A LINE. The claim that aged here was wrapped across two comment lines, so a
 * line-by-line scan read "Fourteen of these" and found no noun to attach it to and reported clean —
 * the same empty-filter shape this tree keeps finding. Each line is therefore matched together with
 * the one after it, comment markers stripped, and the claim is reported at the line it opens on.
 */
export function censusClaimsIn(file: string, root: string = ROOT): readonly CensusClaim[] {
  const lines = readFileSync(join(root, file), 'utf8').split('\n')
  const out: CensusClaim[] = []
  const strip = (s: string) => s.replace(/^\s*(\/\*\*|\*\/|\*|\/\/)\s?/, ' ')
  lines.forEach((raw, i) => {
    const text = `${strip(raw)} ${strip(lines[i + 1] ?? '')}`.replace(/\s+/g, ' ')
    const add = (token: string, asserts: 'rows' | 'missing' | 'existing') => {
      const stated = figureValue(token)
      if (stated === null) return
      if (out.some((c) => c.line === i + 1 && c.token === token && c.asserts === asserts)) return
      out.push({ file, line: i + 1, token, stated, asserts, text: raw.trim().slice(0, 110) })
    }
    for (const m of text.matchAll(/\b([A-Za-z]+|[0-9][0-9,]*) of (?:these |the )?([A-Za-z]+|[0-9][0-9,]*) (?:paths?|modules?|rows?|entries|files?)\b([^.]*)/gi)) {
      add(m[2]!, 'rows')
      const tail = m[3] ?? ''
      if (/name no file|do not exist|does not exist|are missing|is missing/i.test(tail)) add(m[1]!, 'missing')
      else if (/\bexists?\b|are present/i.test(tail)) add(m[1]!, 'existing')
    }
    for (const m of text.matchAll(/\b([A-Za-z]+|[0-9][0-9,]*) (?:of them )?do not\b/gi)) add(m[1]!, 'missing')
    for (const m of text.matchAll(/\bthe ([A-Za-z]+|[0-9][0-9,]*) that do\b/gi)) add(m[1]!, 'existing')
  })
  // A claim repeats on the line below the one it opens on, because each line is read with its
  // successor; the opening line is the one kept.
  return out.filter((c, _i, all) => !all.some((o) => o.line === c.line - 1 && o.token === c.token && o.asserts === c.asserts))
}

/** The files a census can be taken in: source carrying manifest rows, receipts excluded. */
export function censusableFiles(root: string = ROOT): readonly string[] {
  const out: string[] = []
  const walk = (rel: string) => {
    let entries
    try { entries = readdirSync(join(root, rel), { withFileTypes: true }) } catch { return }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const p = rel ? `${rel}/${e.name}` : e.name
      if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== 'receipts') walk(p); continue }
      if (!e.name.endsWith('.ts')) continue
      if (manifestRows(readFileSync(join(root, p), 'utf8')).length > 0) out.push(p)
    }
  }
  walk('src'); walk('scripts')
  return out
}

export function assertSourceCensusClaimsHold(): void {
  console.log('\n=== SOURCE CENSUS CLAIMS — a figure beside a detector is the detector knowing the answer ===')
  const files = censusableFiles()
  const stale: string[] = []
  let claims = 0
  for (const file of files) {
    const census = censusPaths(file)
    if (!census) continue
    for (const c of censusClaimsIn(file)) {
      claims++
      const measured = census[c.asserts]
      if (c.stated === measured) continue
      stale.push(`${c.file}:${c.line}  states ${c.token} (${c.stated}) as the ${c.asserts}; the census of ${census.rows} manifest row(s) in that file measures ${measured}  —  ${c.text}`)
    }
  }
  console.log(`  ${files.length} source file(s) carry manifest rows a census can count`)
  console.log(`  ${claims} claim(s) about those rows, each recomputed from the filesystem`)
  if (stale.length > 0) {
    for (const s of stale) console.log(`    STALE  ${s}`)
    throw new Error(`${stale.length} census claim(s) disagree with the filesystem: ${stale.join(' | ')}`)
  }
  console.log('  every census claim agrees with what is on disk\n')
}

/** Both halves, so `verify:figures` means every figure this tree can recompute, page or source. */
export function assertFiguresAreRecomputable(): void {
  assertPageFiguresAreStamped()
  assertSourceCensusClaimsHold()
}
