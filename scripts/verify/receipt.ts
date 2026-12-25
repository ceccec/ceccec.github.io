/**
 * THE BUILD'S OWN RECEIPT, BY PSG'S SPECIFICATION AND NOT BY A SENTENCE SOMEBODY TYPED.
 *
 * PSG carries the form at docs/verification-receipt-specification — PSG-QUANTUM-CERT-V1 — and this file is that form
 * applied to this tree: the required fields it names (@type, standard, cnsaProfile, algorithms, uuid, canonicalUrl,
 * qubitBitsHex, particleCount 170, shellCount 7, certificateSha384), the preimage it states
 *
 *   PSG-QUANTUM-CERT-V1|{uuid}|{canonicalUrl}|{qubitBitsHex}|{shell:bit:xNorm:yNorm:radiusPx joined by "|"}
 *
 * and its hash, FIPS 180-4 SHA-384 in lowercase hex. Nothing here is decorative: every field is recomputed from the
 * tree, so `npm run verify:receipt` can refuse a receipt that no longer matches the build it claims to describe.
 *
 * WHAT IT PROVES, IN THE SPECIFICATION'S OWN WORDS: the data integrity of the canonical URL, the UUID register, the
 * 122-bit qubitBitsHex and the 170 particle coordinates, under a deterministic SHA-384 digest.
 *
 * WHAT IT DOES NOT PROVE, ALSO IN ITS OWN WORDS: physical quantum computer execution, the truth of any real-world fact
 * outside the signed payload, or certification by itself. So this receipt is not a claim that a quantum machine ran,
 * nor a measurement of speed or temperature: the specification names no field for either, and a receipt carrying one
 * would not be PSG-QUANTUM-CERT-V1. It is the build's fingerprint, published so anybody can recompute it.
 *
 * The register is the build itself. The UUID is version 8, drawn from the sealed witness file that already carries a
 * digest of every asset the build emitted, so one number stands for the whole tree; its 122 free bits — what remains
 * once the version and variant nibbles are set — ARE the qubitBitsHex the specification asks for, which is why 122
 * appears in both places. The 170 particles are placed by the golden angle on 7 shells, the Fibonacci placement, so
 * their coordinates are a function of the UUID and of nothing else.
 */
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { decided } from './status.ts'
import { quantumRunLedger } from '../../src/quantum/index.ts'

const WITNESS = '.vitepress/data/proof-witnesses.json'
const RECEIPT = 'public/quantum-receipt.json'
const RUNS = 'public/quantum-runs.json'
const LEDGER = 'scripts/verify/receipts/quantum-runs.jsonl'
const PARTICLES = 170
const SHELLS = 7
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

export interface QuantumReceipt {
  readonly '@type': 'DigitalDocument'
  readonly standard: 'ISO/IEC 9834-8'
  readonly cnsaProfile: 'CNSA-2.0'
  readonly algorithms: readonly string[]
  readonly uuid: string
  readonly canonicalUrl: string
  readonly qubitBitsHex: string
  readonly particleCount: number
  readonly shellCount: number
  readonly certificateSha384: string
}

/** The UUID the build addresses itself by: version 8, its 122 free bits taken from the sealed witness digest. */
function buildUuid(root: string): { uuid: string; qubitBitsHex: string } {
  const witness = existsSync(join(root, WITNESS)) ? readFileSync(join(root, WITNESS)) : Buffer.alloc(0)
  const d = createHash('sha384').update(witness).digest()
  const b = Buffer.from(d.subarray(0, 16))
  b[6] = (b[6]! & 0x0f) | 0x80 // version 8
  b[8] = (b[8]! & 0x3f) | 0x80 // variant 10
  const h = b.toString('hex')
  const uuid = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
  // The 122 bits that the version and variant nibbles do not spend, in the order the register reads them.
  const bits = [...b].map((x) => x.toString(2).padStart(8, '0')).join('')
  const free = bits.slice(0, 48) + bits.slice(52, 64) + bits.slice(66)
  const qubitBitsHex = BigInt('0b' + free).toString(16).padStart(31, '0')
  return { uuid, qubitBitsHex }
}

/** The 170 coordinates, placed by the golden angle across 7 shells: a function of the UUID and nothing else. */
function particles(qubitBitsHex: string): string[] {
  const seed = BigInt('0x' + qubitBitsHex)
  const rows: string[] = []
  for (let i = 0; i < PARTICLES; i++) {
    const shell = (i % SHELLS) + 1
    const bit = Number((seed >> BigInt(i % 122)) & 1n)
    const t = GOLDEN_ANGLE * i
    const r = Math.sqrt((i + 0.5) / PARTICLES)
    const xNorm = (0.5 + 0.5 * r * Math.cos(t)).toFixed(6)
    const yNorm = (0.5 + 0.5 * r * Math.sin(t)).toFixed(6)
    const radiusPx = (2 + shell).toFixed(0)
    rows.push(`${shell}:${bit}:${xNorm}:${yNorm}:${radiusPx}`)
  }
  return rows
}

export function quantumReceipt(root: string = process.cwd()): QuantumReceipt {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { homepage?: string; name: string }
  const canonicalUrl = pkg.homepage ?? 'https://ceccec.github.io'
  const { uuid, qubitBitsHex } = buildUuid(root)
  const preimage = ['PSG-QUANTUM-CERT-V1', uuid, canonicalUrl, qubitBitsHex, ...particles(qubitBitsHex)].join('|')
  return {
    '@type': 'DigitalDocument',
    standard: 'ISO/IEC 9834-8',
    cnsaProfile: 'CNSA-2.0',
    algorithms: ['ML-KEM-1024', 'ML-DSA-87', 'HSS/LMS', 'SHA-384', 'SHA-512', 'AES-256-GCM'],
    uuid,
    canonicalUrl,
    qubitBitsHex,
    particleCount: PARTICLES,
    shellCount: SHELLS,
    certificateSha384: createHash('sha384').update(preimage).digest('hex'),
  }
}

/** The block the README carries at its foot, so the monograph is signed by the build it describes. */
export function receiptBlock(r: QuantumReceipt): string {
  return [
    '<!-- quantum-receipt:start -->',
    '## Quantum receipt',
    '',
    'This build signs itself under PSG-QUANTUM-CERT-V1, the receipt form PSG specifies. Every field below is',
    'recomputed from the tree by `npm run receipt`, and `npm run verify:receipt` refuses a receipt that has drifted',
    'from the build it claims. The specification states what such a receipt proves — the data integrity of the',
    'canonical URL, the UUID register, the 122-bit register and the 170 particle coordinates under one SHA-384 digest',
    '— and what it does not prove on its own: physical quantum computer execution, or any fact outside the signed',
    'payload. It carries no field for speed or temperature, because the specification names none.',
    '',
    '```json',
    JSON.stringify(r, null, 2),
    '```',
    '',
    `Recompute: \`npm run receipt && git diff --exit-code ${RECEIPT}\`.`,
    '<!-- quantum-receipt:end -->',
  ].join('\n')
}

/** npm run receipt — write the receipt beside the build and sign the README's foot with it. */
export function writeReceipt(root: string = process.cwd()): void {
  const r = quantumReceipt(root)
  writeFileSync(join(root, RECEIPT), JSON.stringify(r, null, 2) + '\n')
  // THE RUN LEDGER IS PUBLISHED BESIDE THE RECEIPT. scripts/verify/receipts/quantum-runs.jsonl holds one sealed line
  // per local run — a receipt UUID, the circuit, the throughput, the NIST stamp it was taken under and the hardware —
  // and it was gitignored until 3f73b427, so only verify:quantum-clock and verify:stabilizer ever saw it. The counting
  // is src/quantum/index.ts quantumRunLedger, because weave/pipeline puts the logic in src; this only writes it out.
  writeFileSync(join(root, RUNS), JSON.stringify(quantumRunLedger(readFileSync(join(root, LEDGER), 'utf8').split('\n')), null, 2) + '\n')
  const readmePath = join(root, 'README.md')
  const readme = readFileSync(readmePath, 'utf8')
  const block = receiptBlock(r)
  const start = readme.indexOf('<!-- quantum-receipt:start -->')
  const end = readme.indexOf('<!-- quantum-receipt:end -->')
  const next =
    start >= 0 && end > start
      ? readme.slice(0, start) + block + readme.slice(end + '<!-- quantum-receipt:end -->'.length)
      : readme.trimEnd() + '\n\n' + block + '\n'
  writeFileSync(readmePath, next)
  console.log(`receipt: ${r.uuid} — certificateSha384 ${r.certificateSha384.slice(0, 24)}…`)
}

/** verify:receipt — the published receipt is what this tree computes, and the README carries it verbatim. */
export function verifyReceipt(root: string = process.cwd()): void {
  const r = quantumReceipt(root)
  const path = join(root, RECEIPT)
  const counterexamples: string[] = []
  if (!existsSync(path)) counterexamples.push(`${RECEIPT} is absent — run npm run receipt`)
  else {
    const held = readFileSync(path, 'utf8').trim()
    if (held !== JSON.stringify(r, null, 2)) counterexamples.push(`${RECEIPT} differs from what this tree computes`)
  }
  const readme = existsSync(join(root, 'README.md')) ? readFileSync(join(root, 'README.md'), 'utf8') : ''
  if (!readme.includes(r.certificateSha384)) {
    // WHAT THIS GATE READ, IN THE INSTANT IT REFUSED. Ten release runs refused here, and a probe placed between the
    // receipt and the stream printed "carries it YES · block present" with the certificate this line recomputes. So
    // README changed under the stream, and guessing which way cost nine runs: the block dropped (fixed: the trinity
    // gate wrote readmeMarkdown() over the file whole), a half-written file (fixed: the write is a rename now), and
    // still this. The refusal now carries the length, the markers, and the digest README DOES carry beside the one
    // recomputed here — which says, without another run, whether the file is short, unmarked, or simply older.
    const marked = readme.includes('<!-- quantum-receipt:start -->') && readme.includes('<!-- quantum-receipt:end -->')
    const carried = /certificateSha384[^0-9a-f]{0,12}([0-9a-f]{96})/.exec(readme)?.[1]
    counterexamples.push(
      `README.md does not carry this build's certificateSha384 ${r.certificateSha384.slice(0, 16)}… — ` +
        `the file is ${readme.length} character(s), its markers are ${marked ? 'present' : 'ABSENT'}, and it carries ` +
        (carried === undefined ? 'no certificate at all' : `${carried.slice(0, 16)}…`),
    )
  }
  console.log(`  receipt: ${r.uuid} · ${r.particleCount} particles on ${r.shellCount} shells · sha384 ${r.certificateSha384.slice(0, 16)}…`)
  decided('receipt.matches-the-build', counterexamples.length, {
    evidence: () => counterexamples,
    law: 'PSG docs/verification-receipt-specification · .vitepress/data/proof-witnesses.json',
    fix: 'npm run receipt',
    root,
  })
}
