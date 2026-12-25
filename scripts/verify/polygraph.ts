import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { quantumPolygraph } from '../../src/heaven/core/index.ts'
import { decided } from './status.ts'

// src/heaven/core/index.ts:753 · src/heaven/core/statements/index.ts:573
export function assertProseAndLogicPassThePolygraph(root: string = process.cwd()): void {
  const dir = join(root, 'scripts/verify')
  const subjects: { what: string; text: string }[] = []

  for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts'))) {
    const src = readFileSync(join(dir, file), 'utf8')
    for (const [i, m] of [...src.matchAll(/law: '((?:[^'\\]|\\.)*)'/g)].entries()) subjects.push({ what: `${file} law ${i + 1}`, text: m[1]! })
    for (const [i, m] of [...src.matchAll(/decided\('([^']+)'/g)].entries()) subjects.push({ what: `${file} statement ${i + 1}`, text: m[1]! })
  }
  subjects.push({ what: 'README.md', text: readFileSync(join(root, 'README.md'), 'utf8') })
  subjects.push({ what: 'the last commit message', text: execFileSync('git', ['-C', root, 'log', '-1', '--pretty=%B'], { encoding: 'utf8' }) })

  const read = subjects.map((s) => ({ ...s, p: quantumPolygraph(s.text) }))

  // src/heaven/core/statements/index.ts:573 — the reading flags documented patterns, not individual-case lies, so a flag is a
  // thing to account for and never a verdict. Each accepted one names the source that carries it.
  // Accounted for means the text NAMES ITS SOURCE — a path with a line, or a standard's identifier. A list of
  // accepted subjects was the first form and it accepted README.md by name; the next reading flagged the commit
  // message, which had quoted the same sentence, and a list would have grown one entry per place the phrase
  // travelled. What makes a flagged pattern answerable is the citation beside it, wherever it appears.
  const CITES = /(src|scripts|packages)\/[A-Za-z0-9._/-]+\.(ts|mjs|json):\d+|arXiv:[a-z-]+\/\d+|RFC ?\d{3,5}|FIPS ?\d{3}(-\d)?|ISO\/IEC ?\d+/
  const unaccounted = read
    .filter((r) => r.p.reading.flagged.length > 0 && !CITES.test(r.text))
    .map((r) => `${r.what}: ${JSON.stringify(r.p.reading.flagged)} · names no source · fingerprint ${String(r.p.reading.fingerprint).slice(0, 16)}`)

  console.log(decided('polygraph.every-flag-is-accounted-for', unaccounted.length, {
    evidence: () => unaccounted,
    law: 'src/heaven/core/statements/index.ts:573 · src/heaven/core/index.ts:753',
    fix: 'read the flag, then either name its source in ACCOUNTED or change the prose',
    root,
  }))

  const offPath = read.filter((r) => !r.p.reading.onHarmonicPath)
  for (const r of offPath) console.log(`  polygraph: ${r.what} routed off the harmonic path · fingerprint ${String(r.p.reading.fingerprint).slice(0, 16)}`)

  console.log(`  polygraph: ${read.length} subject(s) read · ${read.filter((r) => r.p.reading.onHarmonicPath).length} on path · ${read.reduce((n, r) => n + r.p.reading.hotspots, 0)} hotspot(s)`)
}
