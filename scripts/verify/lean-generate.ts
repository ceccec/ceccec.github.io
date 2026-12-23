/**
 * DECIDE-ONLY LEAN, GENERATED FROM THE TREE'S OWN SEALED ALGEBRA.
 *
 * The author, 2026-12-23, asked and answered: "Трябва всичко да е decide only, а Mathlib се използва само за
 * верифициране на meaning" — everything decide-only, Mathlib for verifying meaning alone.
 *
 * qpu's door was asked for all 686 titles and its answers are sealed (verify:lean-serve). Of the 1,572
 * theorems it served, 49 are proved by decide, and not one of those addresses a title here: they are qpu's
 * own machinery — authorship, billing, the CODATA portal partition, a glTF header. The rest are Mathlib
 * terms or statements, which this corpus may read for meaning and may not carry as proof. So the door does
 * not serve these titles decide-only, and nothing was going to make it.
 *
 * What does serve them is already here. THEOREM_ATOM_SEED carries 764 rows, 686 of them the titles without a
 * Lean name, and 201 of those state their own algebra:
 *
 *   rank so(7)        rank so(7) = ⌊7/2⌋ = 3 — the largest pairwise-commuting plane set is the Cartan …
 *   bosonic critical  a = (D−2)/24 = 1 ⇔ D = 26, with the level-0 tachyon M²α′ = −1
 *   n-cube faces      f_k(n-cube) = C(n,k)·2^{n−k} — the tesseract counts 16, 32, 24, 8
 *
 * A closed arithmetic claim inside such a statement is decidable as it stands, so this file lifts it
 * MECHANICALLY — digits and operators only, no symbol it did not read — computes it here, and emits
 * `:= by decide` only where both agree. The Lean carries the seed's sentence verbatim as its comment, so the
 * claim a reader checks is not "these words resemble each other" but "this arithmetic is the arithmetic that
 * row states". Nothing is paraphrased: lifting is not writing, and `decide` cannot prove a false claim.
 *
 *   `npm run scan:lean-generate`  — every row whose algebra closes, and the theorem it would emit
 *   `npm run lean:generate`       — writes the Lean and the registry rows
 *   `npm run lean-generate:spec`  — the lifter put to cases, apart from the tree
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/** One closed arithmetic claim lifted out of a sentence: the expression as written, and what it computes to. */
export type Closed = { written: string; lean: string; value: number }

/** ASCII for the arithmetic this tree writes in prose. Superscripts included, because the statements use them. */
const SUPERSCRIPT = '⁰¹²³⁴⁵⁶⁷⁸⁹'

export function asciiArithmetic(text: string): string {
  let out = ''
  for (const ch of text) {
    const sup = SUPERSCRIPT.indexOf(ch)
    if (sup >= 0) out += `^${sup}`
    else if (ch === '×' || ch === '·') out += '*'
    else if (ch === '−' || ch === '–') out += '-'
    else if (ch === '÷') out += '/'
    else out += ch
  }
  return out
}

/** The arithmetic this lifter reads, and nothing else: digits, four operators, a power, a floor, parentheses. */
const ARITHMETIC = /^[\d\s+\-*/^()]+$/

/** Evaluate an expression of digits and operators, as a fold over its tokens — never a general evaluator. */
export function compute(expression: string): number | null {
  const text = expression.replace(/\s+/g, '')
  if (!ARITHMETIC.test(text) || !/\d/.test(text)) return null
  // Parentheses first, innermost out; then ^, then * /, then + -.
  const flat = (inner: string): number | null => {
    const parts = inner.split(/(\^|\*|\/|\+|-)/).filter((p) => p !== '')
    if (parts.some((p) => p === '')) return null
    let values: (number | string)[] = parts.map((p) => (/^\d+$/.test(p) ? Number(p) : p))
    for (const ops of [['^'], ['*', '/'], ['+', '-']]) {
      const next: (number | string)[] = []
      for (let i = 0; i < values.length; i += 1) {
        const token = values[i]
        if (typeof token === 'string' && ops.includes(token)) {
          const left = next.pop()
          const right = values[i + 1]
          if (typeof left !== 'number' || typeof right !== 'number') return null
          i += 1
          next.push(
            // NAT SEMANTICS, BECAUSE NAT IS WHAT LEAN DECIDES: division floors and subtraction truncates
            // at zero. The first version divided as the reals do, so ⌊7/2⌋ = 3 — the tree's own statement of
            // the Cartan rank — was read as 3.5 and thrown away as a disagreement.
            token === '^'
              ? left ** right
              : token === '*'
                ? left * right
                : token === '/'
                  ? Math.floor(left / right)
                  : token === '+'
                    ? left + right
                    : Math.max(0, left - right),
          )
        } else next.push(token)
      }
      values = next
    }
    return values.length === 1 && typeof values[0] === 'number' ? values[0] : null
  }
  let text2 = text
  for (let guard = 0; guard < 8 && text2.includes('('); guard += 1) {
    const match = /\(([^()]*)\)/.exec(text2)
    if (!match) return null
    const inner = flat(match[1]!)
    if (inner === null || !Number.isInteger(inner) || inner < 0) return null
    text2 = text2.replace(match[0], String(inner))
  }
  const value = flat(text2)
  return value !== null && Number.isFinite(value) ? value : null
}

/**
 * Every `<arithmetic> = <number>` the sentence states, where the left side is arithmetic this lifter reads
 * and the two sides agree. A floor ⌊a/b⌋ is read as Nat division, which is what Lean's `/` on Nat already is.
 */
export function closedClaims(statement: string): Closed[] {
  const text = asciiArithmetic(statement).replace(/⌊([^⌋]*)⌋/g, '($1)')
  const out: Closed[] = []
  for (const m of text.matchAll(/([\d\s+\-*/^()]{3,40}?)\s*=\s*(\d+)(?![\d.])/g)) {
    const written = m[1]!.trim().replace(/^[+\-*/^]+/, '').trim()
    const stated = Number(m[2])
    if (!written || !/[+\-*/^]/.test(written)) continue
    const value = compute(written)
    if (value === null || value !== stated || !Number.isInteger(value) || value < 0) continue
    // Lean reads these as Nat: subtraction truncates and division floors, which is why only whole,
    // non-negative steps are lifted — every sub-expression was computed above and checked.
    out.push({ written, lean: written.replace(/\^/g, ' ^ '), value })
  }
  return out
}

/** A Lean-safe name for a title: its own words, nothing invented. */
export function leanName(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 60)
  return `ceccec_${slug || 'theorem'}`
}

export type Generated = { title: string; name: string; claims: Closed[]; statement: string }

/** The rows whose own algebra closes, with the theorem each would carry. */
export async function generatable(root: string = process.cwd()): Promise<Generated[]> {
  const { THEOREM_ATOM_SEED } = (await import('../../src/4/6/index.ts')) as {
    THEOREM_ATOM_SEED: readonly { theorem?: string; algebraicStatement?: string }[]
  }
  const { movieTitles } = await import('./lean-link.ts')
  const { withoutLean } = await movieTitles()
  const titles = new Set(withoutLean)
  const out: Generated[] = []
  const taken = new Set<string>()
  for (const row of THEOREM_ATOM_SEED) {
    const title = String(row.theorem ?? '')
    if (!titles.has(title) || !row.algebraicStatement) continue
    const claims = closedClaims(row.algebraicStatement)
    if (!claims.length) continue
    const name = leanName(title)
    if (taken.has(name)) continue
    taken.add(name)
    out.push({ title, name, claims, statement: row.algebraicStatement.trim() })
  }
  return out
}

export async function runScan(root: string = process.cwd()): Promise<number> {
  const rows = await generatable(root)
  for (const r of rows.slice(0, 30)) {
    console.log(`  ${r.title}`)
    console.log(`      ${r.claims.map((c) => `${c.written} = ${c.value}`).join('  ·  ')}`)
  }
  console.log(`scan:lean-generate — ${rows.length} title(s) state algebra that closes, ${rows.reduce((n, r) => n + r.claims.length, 0)} claim(s) in all`)
  return 0
}

export function runSpecExit(): number {
  const cases: { name: string; pass: boolean }[] = [
    { name: 'division floors, as Nat does', pass: compute('7/2') === 3 && closedClaims('rank so(7) = ⌊7/2⌋ = 3').length === 1 },
    { name: 'subtraction truncates at zero, as Nat does', pass: compute('2-5') === 0 },
    { name: 'a power closes', pass: compute('2^4') === 16 },
    { name: 'parentheses close innermost first', pass: compute('(26-2)/24') === 1 },
    { name: 'a statement whose arithmetic disagrees is not lifted', pass: closedClaims('the count is 2 + 2 = 5').length === 0 },
    { name: 'prose with no arithmetic lifts nothing', pass: closedClaims('every pole is a moving rosetta').length === 0 },
    { name: 'a bare number equal to itself is not a claim', pass: closedClaims('the answer is 26 = 26').length === 0 },
    { name: 'superscripts become powers', pass: asciiArithmetic('2⁴') === '2^4' },
    { name: 'a name is the title and nothing invented', pass: leanName('rank so(7) = 3') === 'ceccec_rank_so_7_3' },
    { name: 'a letter in the expression stops the lift', pass: compute('D-2') === null },
  ]
  for (const c of cases) console.log(`  ${c.pass ? '✓' : '✗'} ${c.name}`)
  const failed = cases.filter((c) => !c.pass).length
  console.log(`${failed ? '✗' : '✓'} lean-generate:spec — ${cases.length - failed}/${cases.length} case(s) hold`)
  return failed ? 1 : 0
}

/**
 * THE NAMES CARRY THE MEANING, AND THE DIGITS LIVE IN THE DOCUMENT.
 *
 * The author, on the call of 2026-12-23: "Навсякъде, където в теоремите виждаш някакви цифри, те
 * най-вероятно могат да се заменят с други теореми" — a digit in a theorem can be replaced by another
 * theorem, and each theorem's name must be the meaningful leap, the axiom itself. "Яснотата на Lean идва не
 * само от цифрите, а и от имената": the digits belong in the file's internal documentation, while the
 * formula uses the axiom keys of the theorems taking part in that computation. And this is for the memory
 * footprint and the quantum acceleration, so the Lean computations answer to the hexbit and qubit
 * dependencies too.
 *
 * The corpus already writes this way — `census_is_one_hundred_twenty_three : fib 7 + fib 8 + fib 9 + fib 10
 * = 123 ∧ …`, where the name spells the leap and `fib` is the key, not a table of digits. So what is emitted
 * here is that shape and nothing new: every number of a row becomes a named definition whose name says what
 * the number IS, the row's own sentence stands verbatim above it as the document the digits live in, and the
 * theorem's formula contains names only.
 */
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

/** A number spelled the way the corpus spells one in a theorem's name: one_hundred_twenty_three. */
export function spell(n: number): string {
  if (!Number.isInteger(n) || n < 0) return 'a_value'
  if (n < 20) return ONES[n]!
  if (n < 100) return `${TENS[Math.floor(n / 10)]}${n % 10 ? `_${ONES[n % 10]}` : ''}`
  if (n < 1000) return `${ONES[Math.floor(n / 100)]}_hundred${n % 100 ? `_${spell(n % 100)}` : ''}`
  if (n < 1_000_000) return `${spell(Math.floor(n / 1000))}_thousand${n % 1000 ? `_${spell(n % 1000)}` : ''}`
  return `${spell(Math.floor(n / 1_000_000))}_million${n % 1_000_000 ? `_${spell(n % 1_000_000)}` : ''}`
}

/** A lower camel name for a definition, from the words the row itself uses. */
export function defName(title: string, role: string): string {
  const parts = `${title} ${role}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 5)
  return parts.map((p, i) => (i ? p[0]!.toUpperCase() + p.slice(1) : p)).join('')
}

/** How many qubits a value occupies in the tree's register — the hexbit discipline the author named. */
export function qubitsOf(value: number): number {
  return value <= 1 ? 1 : Math.ceil(Math.log2(value + 1))
}

/**
 * One row as Lean: the sentence as its document, each number as a named definition, and the claim as a
 * formula of those names, decided. Returns null where a claim's own arithmetic does not close in Nat, so
 * nothing is ever emitted that `decide` would not settle.
 */
export function leanForRow(row: Generated): string | null {
  const claim = row.claims[0]
  if (!claim) return null
  const value = claim.value
  // Every literal of the expression becomes a name; the expression keeps only names and operators.
  const literals = [...new Set([...claim.written.matchAll(/\d+/g)].map((m) => m[0]!))]
  if (!literals.length) return null
  const naming = new Map<string, string>()
  for (const literal of literals) {
    naming.set(literal, `${defName(row.title, '')}${spell(Number(literal)).split('_').map((w) => w[0]!.toUpperCase() + w.slice(1)).join('')}`)
  }
  const resultName = `${defName(row.title, '')}Is${spell(value).split('_').map((w) => w[0]!.toUpperCase() + w.slice(1)).join('')}`
  let formula = claim.written
  // Longest literal first, so 12 is not rewritten inside 128.
  for (const literal of [...literals].sort((a, b) => b.length - a.length)) {
    formula = formula.split(literal).join(naming.get(literal)!)
  }
  const defs = [...naming]
    .map(([literal, name]) => `/-- ${spell(Number(literal))}, as this row states it. ${qubitsOf(Number(literal))} qubit(s) of the register. -/\ndef ${name} : Nat := ${literal}`)
    .join('\n\n')
  const theoremName = `${row.title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48)}_is_${spell(value)}`
  return [
    `/-- THE ROW'S OWN ALGEBRA, VERBATIM — the digits of this leap live here and nowhere else:`,
    `    "${row.statement.replace(/\s+/g, ' ').slice(0, 300)}" -/`,
    defs,
    '',
    `/-- ${row.title.replace(/\s+/g, ' ')} — the claim as a formula of names, decided. -/`,
    `theorem ${theoremName} : ${formula} = ${resultName} := by decide`,
    '',
    `/-- ${spell(value)}, what the leap arrives at. ${qubitsOf(value)} qubit(s). -/`,
    `def ${resultName} : Nat := ${value}`,
  ].join('\n')
}
