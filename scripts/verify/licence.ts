/**
 * ONE LICENCE, STATED THE SAME WAY EVERYWHERE IT IS STATED.
 *
 * The owner's rule (2026-12-07): CC BY-NC-ND 4.0 in every repository, except a package that adapts another
 * maintainer's work and must follow that maintainer's licence. Before this gate the tree said three things at once —
 * the root, the citation and the deposit said CC-BY-NC-ND-4.0 while two packages said MIT and one said Apache-2.0 —
 * and nothing noticed, because each file was only ever read alone.
 *
 * The expected identifier is not typed here. It is PUBLICATION_CREDIT.licence, the one value the citation, the
 * deposit and the release notes already read. Every tracked file that declares a licence (each package.json,
 * each LICENSE, CITATION.cff, .zenodo.json, and each README.md that carries a licence section) must declare that one.
 *
 * THE EXCEPTION IS A RECORD, NOT A SKIP. A package that adapts an upstream is listed in LICENCE_EXCEPTIONS with the
 * licence it carries and the upstream it follows. An exception with no upstream, one whose file is gone, one whose
 * file says something else, and one whose file already carries the expected licence are each refused — an exception
 * list that can rot is a second place for the drift this gate ends.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PUBLICATION_CREDIT } from '../../src/research/index.ts'
import { decided } from './status.ts'

export interface LicenceDeclaration {
  /** Path from the repository root. */
  readonly file: string
  /** The identifier the file declares, or null when it declares none. */
  readonly declared: string | null
}

export interface LicenceException {
  readonly file: string
  /** The licence the adapter carries. */
  readonly licence: string
  /** The upstream work whose maintainer's licence it follows. */
  readonly upstream: string
}

/** Adapters that follow an upstream maintainer's licence. Empty: nothing in this tree adapts another's work. */
export const LICENCE_EXCEPTIONS: readonly LicenceException[] = []

export const LICENCE_WAY =
  'THE WAY: set the licence to the one PUBLICATION_CREDIT.licence names. If the package adapts another maintainer\'s work, ' +
  'record it in LICENCE_EXCEPTIONS (scripts/verify/licence.ts) with the licence it carries and the upstream it follows.'

/** Every way a set of declarations departs from the one expected licence. Pure: no file is read here. */
export function licenceFindings(
  expected: string,
  declarations: readonly LicenceDeclaration[],
  exceptions: readonly LicenceException[],
): string[] {
  const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()
  const byFile = new Map(declarations.map((d) => [d.file, d]))
  const excepted = new Set(exceptions.map((e) => e.file))
  const out: string[] = []
  for (const e of exceptions) {
    const d = byFile.get(e.file)
    if (!e.upstream.trim()) out.push(`${e.file}: the exception names no upstream — an adapter follows someone, and the record must say whom`)
    else if (!d) out.push(`${e.file}: an exception is recorded for a file that declares no licence in this tree — remove it`)
    else if (d.declared !== null && same(d.declared, expected)) out.push(`${e.file}: already declares ${expected} — the exception is stale, remove it`)
    else if (d.declared === null || !same(d.declared, e.licence)) out.push(`${e.file}: declares ${d.declared ?? 'nothing'}, the exception records ${e.licence}`)
  }
  for (const d of declarations) {
    if (excepted.has(d.file)) continue
    if (d.declared === null) out.push(`${d.file}: declares no licence — expected ${expected}`)
    else if (!same(d.declared, expected)) out.push(`${d.file}: declares ${d.declared} — expected ${expected}`)
  }
  return out
}

/** Every tracked file that declares a licence, with what it declares. */
export function licenceDeclarations(root: string = process.cwd()): LicenceDeclaration[] {
  const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\0').filter(Boolean)
  const read = (file: string) => readFileSync(join(root, file), 'utf8')
  const out: LicenceDeclaration[] = []
  for (const file of tracked) {
    const base = file.slice(file.lastIndexOf('/') + 1)
    if (base === 'package.json') {
      const licence = (JSON.parse(read(file)) as { license?: unknown }).license
      out.push({ file, declared: typeof licence === 'string' && licence.trim() ? licence : null })
    } else if (isLicenceFile(base)) {
      out.push({ file, declared: licenceOfText(read(file)) })
    } else if (base === 'CITATION.cff') {
      out.push({ file, declared: /^license:\s*"?([^"\n]+?)"?\s*$/m.exec(read(file))?.[1] ?? null })
    } else if (base === 'README.md') {
      const declared = licenceOfReadme(read(file))
      if (declared !== undefined) out.push({ file, declared: declared || null })
    } else if (base === '.zenodo.json') {
      const licence = (JSON.parse(read(file)) as { license?: unknown }).license
      const id = typeof licence === 'string' ? licence : (licence as { id?: unknown } | null)?.id
      out.push({ file, declared: typeof id === 'string' && id.trim() ? id : null })
    }
  }
  return out
}

/** The titles licence texts print, by identifier. A text is read by its SPDX line first, then by its title. */
const LICENCE_TITLES: readonly (readonly [string, RegExp])[] = [
  ['CC-BY-NC-ND-4.0', /Attribution-NonCommercial-NoDerivatives\s+4\.0/],
  ['CC-BY-NC-ND-4.0', /CC[ -]BY-NC-ND[ -]4\.0/i],
]

/** Whether a file name is a licence file: LICENSE or LICENCE, bare or as .md / .txt. Never a source file. */
export function isLicenceFile(base: string): boolean {
  return /^LICEN[SC]E(\.(md|txt))?$/i.test(base)
}

/** What a README's licence section declares; undefined when it has no such section (then it is not a declaration). */
export function licenceOfReadme(text: string): string | undefined {
  const lines = text.split('\n')
  const at = lines.findIndex((l) => /^#{1,6}\s+licen[sc]e\b/i.test(l))
  if (at < 0) return undefined
  const first = lines.slice(at + 1).map((l) => l.trim()).find(Boolean) ?? ''
  for (const [id, title] of LICENCE_TITLES) if (title.test(first)) return id
  return first.replace(/[*_`]/g, '').slice(0, 80)
}

/** What a licence file declares: its SPDX line, else the identifier whose title it prints, else its first line. */
export function licenceOfText(text: string): string | null {
  const spdx = /SPDX-License-Identifier:\s*(\S+)/.exec(text)?.[1]
  if (spdx) return spdx
  for (const [id, title] of LICENCE_TITLES) if (title.test(text)) return id
  return text.split('\n').map((l) => l.trim()).find(Boolean)?.slice(0, 80) ?? null
}

export function assertLicenceIsEverywhere(root: string = process.cwd()): void {
  const expected = PUBLICATION_CREDIT.licence
  const declarations = licenceDeclarations(root)
  const findings = licenceFindings(expected, declarations, LICENCE_EXCEPTIONS)
  console.log(`  ${declarations.length} licence declaration(s) read · expected ${expected} · ${LICENCE_EXCEPTIONS.length} recorded exception(s)`)
  console.log(decided('licence.declarations-differ', findings.length, {
    law: `every file that declares a licence declares ${expected}, or is a recorded adapter that follows a named upstream. ${LICENCE_WAY}`,
    evidence: () => findings,
  }))
}

/**
 * runLicenceSurveyExit — the same reader and finder pointed at other checkouts, read-only. It changes nothing and is
 * not a gate: each repository holds its own gate; this reports where a sibling differs so the lead can be raised there.
 * Run: node --experimental-strip-types src/pair/enforcement/script/cli/bootstrap/index.ts run \
 *   scripts/verify/licence.ts runLicenceSurveyExit <dir> [<dir> …]
 */
export function runLicenceSurveyExit(_root: string = process.cwd(), argv: readonly string[] = []): number {
  const expected = PUBLICATION_CREDIT.licence
  let differing = 0
  for (const dir of argv) {
    const declarations = licenceDeclarations(dir)
    const findings = licenceFindings(expected, declarations, [])
    differing += findings.length
    console.log(`${dir}: ${declarations.length} declaration(s), ${findings.length} differ from ${expected}`)
    for (const f of findings) console.log(`    ${f}`)
  }
  return differing === 0 ? 0 : 1
}

/**
 * runLicenceSpecExit — the finder against hand-built declarations, then the reader against the real tree.
 * Run: node --experimental-strip-types src/pair/enforcement/script/cli/bootstrap/index.ts run \
 *   scripts/verify/licence.ts runLicenceSpecExit
 */
export function runLicenceSpecExit(root: string = process.cwd(), _argv: readonly string[] = []): number {
  const X = 'CC-BY-NC-ND-4.0'
  const ok = { file: 'package.json', declared: X }
  const adapter = { file: 'adapters/cirq/package.json', declared: 'Apache-2.0' }
  const recorded = { file: adapter.file, licence: 'Apache-2.0', upstream: 'quantumlib/Cirq' }
  const count = (d: readonly LicenceDeclaration[], e: readonly LicenceException[] = []) => licenceFindings(X, d, e)
  const real = licenceDeclarations(root)
  const realFiles = new Set(real.map((d) => d.file))
  const checks: [string, boolean][] = [
    ['T1 every declaration equal → no finding', count([ok, { file: 'CITATION.cff', declared: X }]).length === 0],
    ['T2 one MIT → one finding naming the file', count([ok, { file: 'packages/a/package.json', declared: 'MIT' }]).length === 1
      && count([ok, { file: 'packages/a/package.json', declared: 'MIT' }])[0]!.includes('packages/a/package.json')],
    ['T3 the deposit\'s lower-case spelling is the same licence', count([{ file: '.zenodo.json', declared: 'cc-by-nc-nd-4.0' }]).length === 0],
    ['T4 a file that declares nothing is a finding', count([{ file: 'packages/b/package.json', declared: null }]).length === 1],
    ['T5 a recorded adapter with a named upstream → no finding', count([ok, adapter], [recorded]).length === 0],
    ['T6 an exception with no upstream is refused', count([ok, adapter], [{ ...recorded, upstream: ' ' }]).length === 1],
    ['T7 an exception whose file says something else is refused', count([ok, { ...adapter, declared: 'MIT' }], [recorded]).length === 1],
    ['T8 an exception whose file is gone is refused', count([ok], [recorded]).length === 1],
    ['T9 an exception whose file already carries the licence is refused', count([ok, { ...adapter, declared: X }], [recorded]).length === 1],
    ['K1 the real tree yields the root, the citation, the deposit and the licence file',
      ['package.json', 'CITATION.cff', '.zenodo.json', 'LICENSE'].every((f) => realFiles.has(f))],
    ['K2 the real licence file is read as the expected licence', real.find((d) => d.file === 'LICENSE')?.declared === PUBLICATION_CREDIT.licence],
    ['F1 LICENSE, LICENSE.md and LICENCE.txt are licence files', ['LICENSE', 'LICENSE.md', 'LICENCE.txt'].every(isLicenceFile)],
    ['F2 a source file named licence.ts, and an HTML page, are not licence files', !isLicenceFile('licence.ts') && !isLicenceFile('LICENSE.html')],
    ['F3 the real tree reads no source file as a licence declaration', real.every((d) => !/\.(ts|js|mjs)$/.test(d.file))],
    ['R1 a README licence section that says MIT declares MIT', licenceOfReadme('# x\n\n## License\n\nMIT\n\n## Author\n') === 'MIT'],
    ['R2 a README section naming the licence in prose declares it, whatever an older note below says',
      licenceOfReadme('## License\n\n**CC BY-NC-ND 4.0** © x — see LICENSE.\n\n> 1.4.0 was MIT\n') === 'CC-BY-NC-ND-4.0'],
    ['R3 a README with no licence section declares nothing and is not a declaration', licenceOfReadme('# just a readme\n') === undefined],
  ]
  const bad = checks.filter(([, pass]) => !pass).map(([n]) => n)
  for (const [n, pass] of checks) console.log(`  ${pass ? '✓' : '✗'} ${n}`)
  console.log(`licence-spec: ${checks.length - bad.length}/${checks.length} ${bad.length === 0 ? '→ PASS' : 'FAIL'}`)
  return bad.length === 0 ? 0 : 1
}
