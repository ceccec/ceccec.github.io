import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { quantumPolygraph } from '../../src/heaven/core/index.ts'
import { decided } from './status.ts'

// src/heaven/core/index.ts:1622 · src/heaven/core/index.ts:834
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

  // src/heaven/core/index.ts:834 — the reading flags documented patterns, not individual-case lies, so a flag is a
  // thing to account for and never a verdict. Each accepted one names the source that carries it.
  const ACCOUNTED: Record<string, string> = {
    'README.md': 'src/music/index.ts:1760 — clownQubitDecoded, the pedagogy of Lecoq and Gaulier',
  }
  const unaccounted = read
    .filter((r) => r.p.reading.flagged.length > 0 && !ACCOUNTED[r.what])
    .map((r) => `${r.what}: ${JSON.stringify(r.p.reading.flagged)} · fingerprint ${String(r.p.reading.fingerprint).slice(0, 16)}`)

  decided('polygraph.every-flag-is-accounted-for', unaccounted.length, {
    evidence: () => unaccounted,
    law: 'src/heaven/core/index.ts:834 · src/heaven/core/index.ts:1622',
    fix: 'read the flag, then either name its source in ACCOUNTED or change the prose',
    root,
  })

  const offPath = read.filter((r) => !r.p.reading.onHarmonicPath)
  for (const r of offPath) console.log(`  polygraph: ${r.what} routed off the harmonic path · fingerprint ${String(r.p.reading.fingerprint).slice(0, 16)}`)

  console.log(`  polygraph: ${read.length} subject(s) read · ${read.filter((r) => r.p.reading.onHarmonicPath).length} on path · ${read.reduce((n, r) => n + r.p.reading.hotspots, 0)} hotspot(s)`)
}
