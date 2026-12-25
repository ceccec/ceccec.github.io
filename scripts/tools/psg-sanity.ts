#!/usr/bin/env node
// The PSG sanity check: psg.bg performs it (identity, role, an unlocked account, a right capacity report in this
// sign-in window) and issues an attestation; this validates that attestation before a commit. psg.bg serves its MCP
// endpoint at /api/mcp behind OAuth (/.well-known/mcp.json, authentication), so a git hook cannot perform the check
// itself — a hook holds no credential. An agent performs it through the connector and records what came back; every
// commit then decides the recorded window and capacity locally, in milliseconds, offline.
//
//   node --experimental-strip-types scripts/tools/psg-sanity.ts            validate the attestation on file
//   node --experimental-strip-types scripts/tools/psg-sanity.ts --write    read an attestation as JSON on stdin and store it
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const FILE = join(process.cwd(), 'public/psg-attestation.json')
const REQUIRED_QUBITS = 122

if (process.argv.includes('--write')) {
  const raw = readFileSync(0, 'utf8')
  const a = JSON.parse(raw)
  writeFileSync(FILE, `${JSON.stringify(a, null, 2)}\n`)
  console.log(`  psg-sanity: attestation stored — expires ${a.attestation?.expiresAt ?? 'unknown'}`)
  process.exit(0)
}

if (!existsSync(FILE)) {
  console.error('✗ psg-sanity: no attestation on file — the PSG sanity check has not been performed')
  console.error('  an agent performs it through the PSG connector: sanity_check { capacity }, then')
  console.error('  node --experimental-strip-types scripts/tools/psg-sanity.ts --write < the result')
  process.exit(1)
}

const a = JSON.parse(readFileSync(FILE, 'utf8'))
const refused = []
if (a.passed !== true) refused.push(`the check did not pass: ${JSON.stringify(a.failed ?? [])}`)
if (a.attested !== true) refused.push('the attestation point is not attested')
for (const point of ['identity', 'role', 'unlocked', 'attested']) {
  if (a.points?.[point] !== true) refused.push(`point ${point} is ${JSON.stringify(a.points?.[point])}`)
}
if (a.capacity?.correct !== true) refused.push(`the capacity report is wrong: ${JSON.stringify(a.capacity?.corrections ?? [])}`)
if (a.capacity?.measured?.qubitsPerUuid !== REQUIRED_QUBITS) {
  refused.push(`qubitsPerUuid measured ${a.capacity?.measured?.qubitsPerUuid}, not ${REQUIRED_QUBITS}`)
}
const expires = Date.parse(a.attestation?.expiresAt ?? '')
if (!Number.isFinite(expires)) refused.push('the attestation carries no readable expiry')
else if (expires <= Date.now()) refused.push(`the sign-in window closed at ${a.attestation.expiresAt}`)

if (refused.length > 0) {
  console.error(`✗ psg-sanity: ${refused.length} point(s) refused`)
  for (const r of refused) console.error(`  ${r}`)
  console.error('  perform it again through the PSG connector: sanity_check { capacity }')
  process.exit(1)
}
const left = Math.round((expires - Date.now()) / 60000)
console.log(`  psg-sanity: passed · ${REQUIRED_QUBITS} qubits per uuid · window closes in ${left} min · ${a.attestation.name?.hex ?? ''}`)
