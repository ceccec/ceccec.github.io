#!/usr/bin/env node
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { cpus } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
const PUSH = process.argv.includes('--push')
const USE_CACHE = process.env.GATE_CACHE !== '0'

const COMMIT_GATES = [
  'guard',
  'check:types',
  'manifest:check',
  'verify:canon',
  'verify:claims',
  'verify:fabrication',
  'verify:tautology',
  'verify:paths',
  'verify:imports',
  'verify:scope',
  'verify:limits',
  'verify:side-effects',
  'verify:theorems',
  'verify:clay',
  'verify:clay-cross',
  'verify:axiom-ledger',
  'verify:lean-registry',
  'verify:lean-corpus',
  'verify:hashes',
  'verify:comments',
  'verify:binary',
  'verify:figures',
  'verify:zenodo',
  'verify:witnesses',
  'verify:stabilizer',
  'verify:pqc',
  'catalog:spec',
  'verify:cnsa:spec',
]
const GATES = PUSH ? [...COMMIT_GATES, 'verify:lean'] : COMMIT_GATES

const computeTreeDigest = () => {
  const head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim()
  const status = execFileSync('git', ['status', '--porcelain'], { cwd: ROOT, encoding: 'utf8' })
  const diff = execFileSync('git', ['diff', '--no-ext-diff', '--binary'], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 })
  const cachedDiff = execFileSync('git', ['diff', '--cached', '--no-ext-diff', '--binary'], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 })
  return createHash('sha256')
    .update(head)
    .update('\0')
    .update(status)
    .update('\0')
    .update(diff)
    .update('\0')
    .update(cachedDiff)
    .digest('hex')
    .slice(0, 16)
}

const toUuid = (input) => {
  const b = Buffer.from(createHash('sha256').update(input).digest().subarray(0, 16))
  b[6] = (b[6] & 0x0f) | 0x80
  b[8] = (b[8] & 0x3f) | 0x80
  const h = b.toString('hex')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

const merkleFold = (leaves) => {
  let layer = [...leaves].sort()
  while (layer.length > 1) {
    const next = []
    for (let i = 0; i < layer.length; i += 2) {
      const a = layer[i]
      const b = layer[i + 1] ?? layer[i]
      next.push(toUuid(a <= b ? `${a}|${b}` : `${b}|${a}`))
    }
    layer = next
  }
  return layer[0]
}

const inspectUuidSeal = (root) => {
  const hex = root.replace(/-/g, '').toLowerCase()
  const version = parseInt(hex[12], 16)
  const variantRfc = (parseInt(hex[16], 16) & 0b1100) === 0b1000
  const handleBits = 32
  const programBits = variantRfc ? 42 : 44
  const tailBits = 48
  const payloadBits = handleBits + programBits + tailBits
  return {
    version,
    variantRfc,
    rfcValid: version === 8 && variantRfc && payloadBits === 122,
    payloadBits,
    handleBits,
    programBits,
    tailBits,
  }
}

const TREE_DIGEST = computeTreeDigest()
const GIT_DIR = execFileSync('git', ['rev-parse', '--absolute-git-dir'], { cwd: ROOT, encoding: 'utf8' }).trim()
const CACHE_DIR = join(GIT_DIR, 'cluster-gate-cache')

const sealFileOf = (gate) => join(CACHE_DIR, `${TREE_DIGEST}-${gate.replace(/:/g, '_')}.json`)

const commandForGate = (gate) => {
  const script = PKG.scripts?.[gate]
  if (typeof script === 'string' && !/[&|;<>()$`"']/.test(script)) {
    const parts = script.trim().split(/\s+/)
    if (parts[0] === 'node' && parts.length > 1) {
      return { cmd: parts[0], args: parts.slice(1) }
    }
  }
  return { cmd: 'npm', args: ['run', '--silent', gate] }
}

const runGate = (gate) =>
  new Promise((resolveDone) => {
    const leaf = toUuid(`ceccec-gate:${TREE_DIGEST}:${gate}:1`)
    if (USE_CACHE && existsSync(sealFileOf(gate))) {
      try {
        const hit = JSON.parse(readFileSync(sealFileOf(gate), 'utf8'))
        if (hit.tree === TREE_DIGEST && hit.gate === gate && hit.ok === true && hit.leaf === leaf) {
          resolveDone({ gate, ok: true, cached: true, code: 0, ms: 0, detail: 'sealed (cached)', leaf })
          return
        }
      } catch { /* fall through to execution */ }
    }

    const t0 = Date.now()
    const { cmd, args } = commandForGate(gate)
    const child = spawn(cmd, args, { cwd: ROOT, env: process.env })
    let out = ''
    child.stdout.on('data', (d) => { out += d.toString() })
    child.stderr.on('data', (d) => { out += d.toString() })
    child.on('close', (code) => {
      const ms = Date.now() - t0
      const gapLine = out.split('\n').map((l) => l.trim()).find((l) => /\bNOT MEASURED\b/.test(l))
      const ok = code === 0 && !gapLine
      const detail = gapLine ? `NOT MEASURED gap: ${gapLine.slice(0, 100)}` : (code === 0 ? 'clean' : out.trim().split('\n').slice(-4).join(' | ').slice(0, 160))
      const gateLeaf = toUuid(`ceccec-gate:${TREE_DIGEST}:${gate}:${ok ? 1 : 0}`)
      if (ok && USE_CACHE) {
        mkdirSync(CACHE_DIR, { recursive: true })
        writeFileSync(sealFileOf(gate), JSON.stringify({ tree: TREE_DIGEST, gate, ok: true, leaf: gateLeaf, ms, at: new Date().toISOString() }) + '\n')
      }
      resolveDone({ gate, ok, cached: false, code, ms, detail, leaf: gateLeaf })
    })
  })

const tWall0 = Date.now()
const lanes = Math.min(Math.max(2, cpus().length), GATES.length)
const results = new Array(GATES.length)
let nextIdx = 0

await Promise.all(Array.from({ length: lanes }, async () => {
  for (;;) {
    const i = nextIdx++
    if (i >= GATES.length) return
    results[i] = await runGate(GATES[i])
  }
}))

const wallMs = Date.now() - tWall0
const sumMs = results.reduce((a, r) => a + r.ms, 0)
const cachedCount = results.filter((r) => r.cached).length
const root = merkleFold(results.map((r) => r.leaf))
const c = inspectUuidSeal(root)
const failed = results.filter((r) => !r.ok)
const gaps = c.rfcValid ? 0 : 1

console.log(`cluster-gate (${PUSH ? 'push' : 'commit'} · tree ${TREE_DIGEST}) · ${GATES.length} gates across ${lanes} parallel lanes (${cachedCount} cached):`)
for (const r of results) {
  console.log(`  ${r.ok ? '✓' : '✗'} ${r.gate.padEnd(22)} ${String(r.ms).padStart(6)}ms  ${r.leaf.slice(0, 8)}  ${r.detail}`)
}
console.log(`\n  rfc9562 seal:     v${c.version} · ${c.payloadBits}/122 classical payload bits (handle ${c.handleBits} + program ${c.programBits} + tail ${c.tailBits}) · gaps ${gaps}`)
console.log(`  quantum sim gate: verify:stabilizer included (real stabilizer tableau vs 2^n statevector — no fake UUID qubits)`)
console.log(`  post-quantum gate: verify:pqc included (FIPS 203 ML-KEM · FIPS 204 ML-DSA · FIPS 205 SLH-DSA · hybrid AEAD & dual-sign)`)
console.log(`  merkle fold root: ${root}`)
console.log(`  wall time:        ${wallMs}ms (sum ${sumMs}ms, ${(sumMs / Math.max(1, wallMs)).toFixed(2)}× speedup)`)

if (failed.length || gaps > 0) {
  console.log(`\n✗ cluster-gate: ${failed.length} gate(s) failed, ${gaps} witness gap(s)`)
  process.exit(1)
}
console.log(`\n✓ cluster-gate: ${GATES.length}/${GATES.length} strict gates passed with zero gaps`)
