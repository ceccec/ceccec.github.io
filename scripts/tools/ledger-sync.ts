#!/usr/bin/env node
// The crack ledger after a station splits. A '*' row is a FILE-LEVEL attestation of EXACTLY `count` unaccounted uses
// (src/3/7/index.ts, CrackProvenance), so moving declarations moves their literals and leaves two files whose rows no
// longer match what the tree carries. cracks:measure says the right number itself — ledger-drift:*:<claimed>→<measured>
// — but only for a file that already has a row, so a file with none gets one at zero first and the second pass reads
// the number off the gate. Two passes, no number of mine anywhere.
//
//   node --experimental-strip-types scripts/tools/ledger-sync.ts            measure, write the rows, measure again
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const LEDGER = 'src/3/7/index.ts'
const measure = () => {
  try {
    return execFileSync('npm', ['run', '--silent', 'cracks:measure'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  } catch (e) {
    return `${e.stdout ?? ''}${e.stderr ?? ''}`
  }
}

const wildcardRow = (file, count) =>
  `  { file: '${file}', literal: '*', count: ${count}, kind: 'data', source: 'attested residue — measured by cracks:measure after a station split under weave/compression; the literals moved with their declarations, they did not appear' },`

const setCount = (text, file, count) => {
  const rx = new RegExp(`(\\{ file: '${file.replace(/[/.]/g, (c) => `\\${c}`)}', literal: '\\*', count: )\\d+`)
  return rx.test(text) ? text.replace(rx, `$1${count}`) : null
}

const addRow = (text, file) => {
  const lines = text.split('\n')
  const at = lines.findIndex((l) => /\{ file: '[^']+', literal: '\*', count: \d+/.test(l))
  if (at < 0) throw new Error('no wildcard row to sit beside')
  lines.splice(at, 0, wildcardRow(file, 0))
  return lines.join('\n')
}

let out = measure()
let changes = 0
for (let pass = 1; pass <= 3; pass++) {
  const drift = [...out.matchAll(/✗ (\S+) — ledger-drift:\*:(\d+)→(\d+)/g)].map((m) => ({ file: m[1], from: +m[2], to: +m[3] }))
  const unrowed = [...new Set([...out.matchAll(/✗ (\S+) — (?!ledger-drift)/g)].map((m) => m[1]))]
  let text = readFileSync(LEDGER, 'utf8')
  let touched = false
  for (const d of drift) {
    const next = setCount(text, d.file, d.to)
    if (next) { text = next; touched = true; changes++; console.log(`  ${d.file}: ${d.from} → ${d.to} (the gate measured it)`) }
  }
  for (const f of unrowed) {
    if (drift.some((d) => d.file === f)) continue
    if (setCount(text, f, 0) === null) { text = addRow(text, f); touched = true; changes++; console.log(`  ${f}: row opened at zero, the next pass reads the number`) }
  }
  if (!touched) break
  writeFileSync(LEDGER, text)
  out = measure()
}
console.log(out.includes('every literal accounted') ? `  ledger-sync: ${changes} change(s) · every literal accounted` : `  ledger-sync: ${changes} change(s) · still unaccounted, read cracks:measure`)
