/**
 * A CONSTANT TAGGED CODATA MUST CARRY CODATA'S DIGITS.
 *
 * The author's rule, 2026-12-22: "prose comes from standard meaning only!!!" and "i do not allow to edit
 * prose manually. prose meaning comes from nist codata only." A number is prose too — the shortest kind,
 * and the only kind a reader cannot check by reading.
 *
 * This tree states physical constants in its own source and writes `(CODATA)` beside them. Nothing checked
 * any of them. The comment was the whole provenance: a reader who trusts it is trusting a typist, and a
 * value stays right only until the committee adjusts it. src/quantum/fire/experiments carries ε₀ as
 * 8.8541878128e-12, which was CODATA 2018; the 2022 adjustment moved it, and the comment did not notice.
 *
 * THE RULE, AND WHY IT IS NOT "THE DIGITS MATCH". A tree may state a constant to as few digits as its use
 * needs — c as 2.998e10 cm/s is honest shorthand, not a false claim. What is never honest is a digit that
 * disagrees. So every digit a line STATES must equal the served value rounded to that many significant
 * digits, and a line may state as few as it likes. A rounding passes; a stale adjustment does not.
 *
 * WHERE THE SERVED VALUES COME FROM. Never from this file and never from a model's memory: from
 * .vitepress/data/codata.json, sealed by the catalog from the QPU door that serves PhysicalConstant, the
 * way every other catalogue in this tree is sealed. Until a name is served, the gate does not guess it —
 * it counts it as unserved, and the ratchet only falls.
 *
 *   gate     `npm run verify:codata`  — a stated digit that disagrees with CODATA refuses the commit
 *   ratchet  codata.unserved-constants — how many tagged constants rest on no served value
 */

import { existsSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

import { sources } from './imports.ts'
import { everyRatchet, ratchet } from './status.ts'

/** A constant the tree states and tags as CODATA's. */
export type TaggedConstant = { file: string; line: number; name: string; stated: string; note: string }

const SERVED = '.vitepress/data/codata.json'

/** The significant digits of a decimal as written, and the value itself. */
export function significantDigits(written: string): number {
  const mantissa = written.replace(/e[+-]?\d+$/i, '').replace(/[^0-9]/g, '')
  return mantissa.replace(/^0+/, '').length
}

/** `value` rounded to `digits` significant digits, written the way JavaScript writes it. */
export function toSignificant(value: number, digits: number): number {
  return Number(value.toPrecision(digits))
}

/** The digits of a value, apart from where its decimal point sits: 2.998e10 and 2.99792458e8 share 2998. */
export function mantissa(value: number, digits: number): string {
  if (value === 0) return '0'
  const scaled = Math.abs(value) / 10 ** Math.floor(Math.log10(Math.abs(value)))
  return scaled.toPrecision(digits).replace('.', '').replace(/0+$/, '') || '0'
}

/**
 * THE DECISION, APART FROM THE TREE. A stated value agrees when its digits are the served value's digits,
 * rounded to as many as the statement carries. Fewer digits is shorthand, which is honest; a different
 * digit is a false claim, which is not.
 *
 * THE DECIMAL EXPONENT IS THE UNIT'S, AND THIS GATE DOES NOT CONVERT IT. The tree states c in cm/s where
 * NIST serves m/s, and a unit that differs by a power of ten moves the point without touching a digit. So
 * the comparison is on the digits, and a wrong power of ten is not what this gate decides — the line names
 * its unit for a reader to check. Deciding units would mean parsing them, and a parser that is wrong in
 * silence is how the first matcher here invented three findings.
 */
export function agrees(stated: string, served: number): boolean {
  const statedValue = Number(stated)
  if (!Number.isFinite(statedValue) || !Number.isFinite(served)) return false
  const digits = significantDigits(stated)
  return mantissa(served, digits) === mantissa(statedValue, digits)
}

/** Every constant in the tree whose own line names CODATA or NIST as its source. */
export function taggedConstants(root: string = process.cwd()): TaggedConstant[] {
  const found: TaggedConstant[] = []
  for (const absolute of sources(root, ['src', '.vitepress'])) {
    const file = relative(root, absolute)
    const text = readFileSync(absolute, 'utf8')
    text.split('\n').forEach((line, index) => {
      const comment = /\/\/(.*)$/.exec(line)?.[1] ?? ''
      const tagged = /\b(CODATA|NIST)\b/.test(comment) || /\bCODATA_/.test(line)
      if (!tagged) return
      const declaration = /(?:export\s+)?const\s+([A-Za-z_$][\w$]*)\s*=\s*(-?\d[\d.]*(?:e[+-]?\d+)?)/i.exec(line)
      if (!declaration) return
      found.push({
        file,
        line: index + 1,
        name: declaration[1]!,
        stated: declaration[2]!,
        note: comment.trim().slice(0, 90),
      })
    })
  }
  return found.sort((a, b) => `${a.file}:${a.line}`.localeCompare(`${b.file}:${b.line}`))
}

/** The served table, as the catalog sealed it from the door; absent until the door is asked. */
export function servedValues(root: string = process.cwd()): Map<string, { value: number; source: string }> {
  const path = join(root, SERVED)
  if (!existsSync(path)) return new Map()
  const parsed = JSON.parse(readFileSync(path, 'utf8')) as {
    constants?: Record<string, { value?: number | string; source?: string }>
  }
  const out = new Map<string, { value: number; source: string }>()
  for (const [name, row] of Object.entries(parsed.constants ?? {})) {
    const value = Number(row.value)
    if (Number.isFinite(value)) out.set(name, { value, source: String(row.source ?? SERVED) })
  }
  return out
}

/**
 * A TAGGED CONSTANT NAMES ITS QUANTITY, AND IS NOT GUESSED FROM ITS SPELLING.
 *
 * The first version of this matched a served name when every word of it over three letters appeared beside
 * the constant. "proton mag. mom." has exactly one such word, so every constant that mentioned a proton
 * matched the magnetic moment, and the gate reported three disagreements that were its own doing. A gate
 * that invents its findings is worse than none: it spends the reader's trust on noise.
 *
 * So the line declares the quantity, spelled as NIST spells it in the table — `// proton mass energy
 * equivalent in MeV (CODATA)`. Anything else is unserved, and the ratchet counts it. Provenance in the
 * source is also what a reader of the source needs; a guess would not have been.
 */
export function servedFor(
  constant: TaggedConstant,
  served: ReadonlyMap<string, { value: number; source: string }>,
): { name: string; value: number; source: string } | null {
  const spelling = constant.note.toLowerCase()
  let best: { name: string; value: number; source: string } | null = null
  for (const [name, row] of served) {
    if (!spelling.includes(name)) continue
    // The longest served name the line contains: "proton mass" is also inside "proton mass in u".
    if (!best || name.length > best.name.length) best = { name, ...row }
  }
  return best
}

export function assertCodata(root: string = process.cwd()): void {
  const constants = taggedConstants(root)
  const served = servedValues(root)
  const wrong: string[] = []
  const unserved: string[] = []
  for (const c of constants) {
    const match = servedFor(c, served)
    if (!match) {
      unserved.push(`${c.file}:${c.line}  ${c.name} = ${c.stated}  (${c.note})`)
      continue
    }
    if (!agrees(c.stated, match.value)) {
      wrong.push(
        `${c.file}:${c.line}  ${c.name} = ${c.stated}, but ${match.name} is ${match.value} ` +
          `(${significantDigits(c.stated)} stated digits give ${toSignificant(match.value, significantDigits(c.stated))}) — ${match.source}`,
      )
    }
  }
  console.log(`codata: ${constants.length} tagged constant(s) · ${served.size} served name(s) · ${wrong.length} disagreeing`)
  everyRatchet(() => {
    console.log(
      ratchet('codata.unserved-constants', unserved.length, {
        evidence: () => unserved,
        law: 'a constant tagged CODATA rests on a served value, not on the comment beside it: the comment is a typist, and a value stays right only until the committee adjusts it',
      }),
    )
    if (!wrong.length) {
      console.log('codata.every-stated-digit-agrees: holds — no counterexample')
      return
    }
    for (const w of wrong) console.log(`  ${w}`)
    throw new Error(
      `${wrong.length} constant(s) state a digit CODATA does not. A tree may state fewer digits; it may not state a different one.`,
    )
  })
}

export function runCodataSpecExit(): number {
  const cases: { name: string; pass: boolean }[] = [
    { name: 'shorthand agrees: c as 2.998e10 against 2.99792458e10', pass: agrees('2.998e10', 2.99792458e10) },
    { name: 'a stale adjustment disagrees: 8.8541878128e-12 against 8.8541878188e-12', pass: !agrees('8.8541878128e-12', 8.8541878188e-12) },
    { name: 'the exact value agrees with itself', pass: agrees('938.272', 938.27208943) },
    { name: 'cm/s agrees with the m/s value: the unit moved the point, not a digit', pass: agrees('2.998e10', 2.99792458e8) },
    { name: 'a wrong digit in shorthand disagrees', pass: !agrees('2.997e10', 2.99792458e10) },
    { name: 'significant digits ignore the exponent and the point', pass: significantDigits('8.8541878128e-12') === 11 && significantDigits('0.841e-15') === 3 },
    { name: 'a line that does not name its quantity is unserved', pass: servedFor({ file: 'f', line: 1, name: 'VACUUM_PERMITTIVITY', stated: '1', note: 'ε₀, F/m (CODATA)' }, new Map([['vacuum electric permittivity', { value: 1, source: 's' }]])) === null },
    { name: 'a line that names its quantity is served', pass: servedFor({ file: 'f', line: 1, name: 'E0', stated: '1', note: 'vacuum electric permittivity (CODATA)' }, new Map([['vacuum electric permittivity', { value: 7, source: 's' }]]))?.value === 7 },
    { name: 'a proton constant does not match another proton quantity', pass: servedFor({ file: 'f', line: 1, name: 'M', stated: '1', note: 'proton mass, kg (CODATA)' }, new Map([['proton mag. mom.', { value: 9, source: 's' }]])) === null },
    { name: 'the longest named quantity wins over a shorter one inside it', pass: servedFor({ file: 'f', line: 1, name: 'M', stated: '1', note: 'proton mass in u (CODATA)' }, new Map([['proton mass', { value: 1, source: 's' }], ['proton mass in u', { value: 2, source: 's' }]]))?.value === 2 },
  ]
  for (const c of cases) console.log(`  ${c.pass ? '✓' : '✗'} ${c.name}`)
  const failed = cases.filter((c) => !c.pass).length
  console.log(`${failed ? '✗' : '✓'} codata:spec — ${cases.length - failed}/${cases.length} case(s) hold`)
  return failed ? 1 : 0
}

/**
 * THE SERVED TABLE, FETCHED FROM NIST ITSELF AND SEALED — never typed here.
 *
 * `npm run codata:fetch` reads the CODATA table NIST publishes as fixed-width ASCII, records the URL, the
 * day it was read and a SHA-384 of the exact bytes, and writes .vitepress/data/codata.json. The gate reads
 * only that file, so a commit needs no network and anyone can re-fetch and compare the digest.
 */
export async function runCodataFetch(root: string = process.cwd()): Promise<number> {
  const url = 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt'
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!response.ok) throw new Error(`codata:fetch — ${url} answered ${response.status}`)
  const text = await response.text()
  const { createHash } = await import('node:crypto')
  const digest = createHash('sha384').update(text).digest('hex')
  // Fixed-width: quantity to column 60, value to 85, uncertainty to 110, then the unit.
  const constants: Record<string, { value: number; written: string; uncertainty: string; unit: string; source: string }> = {}
  for (const line of text.split('\n')) {
    if (line.length < 60 || !/\s\s/.test(line)) continue
    const quantity = line.slice(0, 60).trim()
    const written = line.slice(60, 85).replace(/\s/g, '')
    const uncertainty = line.slice(85, 110).replace(/\s/g, '')
    const unit = line.slice(110).trim()
    if (!quantity || !/^-?\d/.test(written)) continue
    const value = Number(written.replace(/\.\.\./g, ''))
    if (!Number.isFinite(value)) continue
    constants[quantity.toLowerCase()] = { value, written, uncertainty, unit, source: `${url} (sha384 ${digest.slice(0, 12)}…)` }
  }
  const count = Object.keys(constants).length
  if (count < 300) throw new Error(`codata:fetch — only ${count} constant(s) parsed from ${url}; the table's shape changed`)
  const { writeFileSync } = await import('node:fs')
  writeFileSync(
    join(root, SERVED),
    `${JSON.stringify({ source: url, read: new Date().toISOString().slice(0, 10), sha384: digest, count, constants }, null, 2)}\n`,
  )
  console.log(`codata:fetch — ${count} constant(s) from ${url}, sealed sha384 ${digest.slice(0, 12)}… → ${SERVED}`)
  return 0
}
