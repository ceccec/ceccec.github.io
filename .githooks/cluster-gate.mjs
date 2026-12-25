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
  'verify:catalog',
  'verify:fabrication',
  'verify:tautology',
  'verify:paths',
  'verify:imports',
  'verify:structure',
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
  'verify:movie',
  'verify:main-ci',
  'verify:rules',
  'catalog:spec',
  'verify:cnsa:spec',
  'manifest:spec',
  'manual:spec',
  'verify:manual',
  'codata:spec',
  'verify:codata',
  'verify:lean-link',
  'verify:lean-serve',
  'lean-generate:spec',
  'verify:seo',
  'verify:standards',
  'verify:prose',
  'verify:algebra', 'verify:animations',
  'verify:witness-gaps',
  'verify:witness-coins',
]
// THE SITE IS BUILT BEFORE THE PUSH, NOT AFTER IT. Forty-seven gates run at commit and not one of them
// renders the site, so a Vue template that throws passes every local gate and falls over only in CI — where
// it takes down BOTH the Pages deploy and the autonomous release, which run in parallel and each build the
// docs themselves. That is how `{{ site.value.title }}` in LeanTheoremPages.vue (a ref read with .value
// inside a template, where refs are already unwrapped) left deploy and release red on three commits in a
// row with nothing published. docs:build is the test, and the test belongs before the push rather than
// after it: the author's order of 2026-12-24 is commit -> deploy -> test -> push -> release.
//
// IT IS NOT IN THE CHAIN YET, AND THE REASON IS NOT TECHNICAL. Measured 2026-12-24: docs:build renders the
// site clean — vitepress-build exit 0 in 105s with zero title errors, once the template ref above was
// fixed — and then fails at enforcement-trinity on `agent-law — 1 finding(s) via weave`. The agent charter
// this repo publishes for agents to read declares the command-pair law but not agent submission to the
// script-shell gates, which the weave requires (see trinity/weave: it tests for "agent submission",
// "entry.mjs" or "script/shell"). Putting the step in the chain today would refuse every push over a line
// only the author writes, and nothing would publish at all — against the standing rule that a fix is
// published the moment it is made. So the step waits here, one edit away, for that declaration.
const GATES = PUSH ? [...COMMIT_GATES, 'verify:lean'] : COMMIT_GATES

const REQUIRED_LEAN_SLUGS = [
  'entropy-recycle-rfc9562-v8-free-payload-partition',
  'entropy-recycle-commit-to-push-recycles-twenty-eight-of-twenty-nine-gates',
  'entropy-recycle-recycled-plus-fresh-conservation',
  'entropy-recycle-recycling-strictly-reduces-fresh-work',
  'entropy-recycle-merkle-fold-strictly-contracts-pairs',
  'entropy-recycle-content-keyed-cache-reuses-identical-tree',
  'pqc-fips203-ml-kem-params-monotone-and-shared-key-thirty-two',
  'pqc-fips204-ml-dsa-params-monotone-and-positive',
  'pqc-fips205-slh-dsa-params-monotone-and-positive',
  'pqc-all-nine-fips-pqc-parameter-sets-span-categories-one-to-five',
  'pqc-grover-halved-symmetric-floors-meet-128-bit-minimum',
  'movie-double-torus-vortex-orbit-and-folds-decide-the-movie',
  'movie-movie-double-torus-projection-matches-the-double-torus-ring',
]

const checkLeanCorpusSeals = () => {
  const corpusPath = join(ROOT, '.vitepress/data/lean-corpus.json')
  if (!existsSync(corpusPath)) return { matched: 0, total: REQUIRED_LEAN_SLUGS.length, missing: REQUIRED_LEAN_SLUGS }
  const rows = JSON.parse(readFileSync(corpusPath, 'utf8'))
  const slugs = new Set(rows.map((r) => r.slug))
  const missing = REQUIRED_LEAN_SLUGS.filter((s) => !slugs.has(s))
  return { matched: REQUIRED_LEAN_SLUGS.length - missing.length, total: REQUIRED_LEAN_SLUGS.length, missing }
}

// Key cache by content tree (git write-tree + working diff + untracked bytes) rather than HEAD SHA so
// pre-commit -> pre-push recycles all 28 identical commit gate seals and runs only verify:lean.
const computeTreeDigest = () => {
  const indexTree = execFileSync('git', ['write-tree'], { cwd: ROOT, encoding: 'utf8' }).trim()
  const workDiff = execFileSync('git', ['diff', '--no-ext-diff', '--binary'], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 })
  const untrackedRaw = execFileSync('git', ['ls-files', '--others', '--exclude-standard', '-z'], { cwd: ROOT, encoding: 'utf8' })
  const untracked = untrackedRaw.split('\0').filter(Boolean).sort()
  const h = createHash('sha384').update(indexTree).update('\0').update(workDiff)
  for (const rel of untracked) {
    h.update('\0').update(rel).update('\0')
    try { h.update(readFileSync(join(ROOT, rel))) } catch { /* deleted between ls and read */ }
  }
  return h.digest('hex').slice(0, 16)
}

const toUuid = (input) => {
  const b = Buffer.from(createHash('sha384').update(input).digest().subarray(0, 16))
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

// A clean checkout of tree T digests to sha256(T + '\0'): the same key computeTreeDigest gives when the
// working diff is empty and nothing is untracked. That is the key pre-push looks up for a pushed commit.
const cleanTreeDigest = (tree) => createHash('sha384').update(tree).update('\0').digest('hex').slice(0, 16)

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()

// pre-push gates what is pushed, not the index: git hands the hook one line per ref on stdin,
// "<local ref> <local sha> <remote ref> <remote sha>". A deleted ref pushes no tree.
const pushedTrees = () => {
  let raw = ''
  try { if (!process.stdin.isTTY) raw = readFileSync(0, 'utf8') } catch { /* no stdin */ }
  const shas = raw.split('\n').map((l) => l.trim().split(/\s+/)[1]).filter((s) => s && !/^0+$/.test(s))
  return [...new Set((shas.length ? shas : [git('rev-parse', 'HEAD')]).map((s) => git('rev-parse', `${s}^{tree}`)))]
}

// A FILE THE GATES THEMSELVES WRITE IS NOT PART OF WHAT THEY ATTEST. verify:quantum-clock and verify:stabilizer
// append one sealed line per run to the run ledger, so the moment the gates finish, the working copy differs from the
// commit they just passed — and the next push refuses, because CAN_RUN below asks for a clean copy. That is a circle:
// the gate dirties the tree it is being asked about. The ledger is tracked, because every line of it is evidence (a
// receipt UUID, the NIST stamp at stratum 1, the hardware), and the lines it grew are carried by the next commit.
// Only this one path is excused, by name, and anything else uncommitted still stops a push.
// EVERY PATH A GATE WRITES MUST BE NAMED HERE, or the push refuses forever. The gates append their run evidence
// while they run, so the working copy is dirty the moment a commit's own pre-commit finishes; CAN_RUN below then
// reads that as "the working copy is not the pushed tree" and declines to gate it. Measured: release-runs.jsonl was
// missing from this set, so nine commits sat unpushed behind a file the gate itself had just written, and each
// attempt to clear it by committing wrote the file again. Adding a path here tolerates a gate's own evidence, and
// nothing else: a source file or a receipt that changed still refuses the push, which is the point.
const GATE_WRITTEN = new Set([
  'scripts/verify/receipts/quantum-runs.jsonl',
  'scripts/verify/receipts/release-runs.jsonl',
])
const workingCopyIsClean = () =>
  git('status', '--porcelain', '--untracked-files=normal')
    .split('\n')
    .filter((line) => line.trim() !== '')
    // The path, not a fixed offset: git() trims its whole output, so the FIRST porcelain line arrives without its
    // leading space and slice(3) ate a character of it — "M scripts/..." read as "cripts/...", which matches nothing.
    .every((line) => GATE_WRITTEN.has(line.replace(/^[ MADRCU?!]{1,2}\s+/u, '').trim()))

const PUSH_TREES = PUSH ? pushedTrees() : []
if (PUSH && PUSH_TREES.length !== 1) {
  console.log(`✗ cluster-gate (push): ${PUSH_TREES.length} distinct trees pushed at once; push one ref at a time`)
  process.exit(1)
}
const TREE_DIGEST = PUSH ? cleanTreeDigest(PUSH_TREES[0]) : computeTreeDigest()
// Gates run against the working copy, so a gate that has no verdict for the pushed tree may run here only when
// the working copy IS that tree; otherwise its verdict would be about other bytes.
const CAN_RUN = !PUSH || (git('rev-parse', 'HEAD^{tree}') === PUSH_TREES[0] && workingCopyIsClean())
// One cache for every worktree of the repository (the common dir, not the per-worktree git dir), so a tree
// gated in a clean worktree is recognised from the main checkout and survives the worktree's removal.
const GIT_COMMON_DIR = resolve(ROOT, git('rev-parse', '--git-common-dir'))
const CACHE_DIR = join(GIT_COMMON_DIR, 'cluster-gate-cache')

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
    if (!CAN_RUN) {
      resolveDone({ gate, ok: false, cached: false, code: 1, ms: 0, leaf: toUuid(`ceccec-gate:${TREE_DIGEST}:${gate}:0`),
        detail: 'no verdict for the pushed tree, and the working copy is not that tree: gate it from a clean checkout of the commit' })
      return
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
const leanSeals = checkLeanCorpusSeals()
const root = merkleFold(results.map((r) => r.leaf))
const c = inspectUuidSeal(root)
const failed = results.filter((r) => !r.ok)
const gaps = (c.rfcValid ? 0 : 1) + leanSeals.missing.length

console.log(`cluster-gate (${PUSH ? 'push' : 'commit'} · tree ${TREE_DIGEST}) · ${GATES.length} gates across ${lanes} parallel lanes (${cachedCount} cached):`)
for (const r of results) {
  console.log(`  ${r.ok ? '✓' : '✗'} ${r.gate.padEnd(22)} ${String(r.ms).padStart(6)}ms  ${r.leaf.slice(0, 8)}  ${r.detail}`)
}
console.log(`\n  rfc9562 seal:     v${c.version} · ${c.payloadBits}/122 classical payload bits (handle ${c.handleBits} + program ${c.programBits} + tail ${c.tailBits}) · gaps ${gaps}`)
console.log(`  entropy recycled: ${cachedCount}/${GATES.length} gates cached · ${leanSeals.matched}/${leanSeals.total} Lean theorems (entropy_recycle + pqc)${leanSeals.missing.length ? ` · missing: ${leanSeals.missing.join(', ')}` : ''}`)
console.log(`  quantum sim gate: verify:stabilizer included (real stabilizer tableau vs 2^n statevector — no fake UUID qubits)`)
console.log(`  post-quantum gate: verify:pqc included (FIPS 203 ML-KEM · FIPS 204 ML-DSA · FIPS 205 SLH-DSA · hybrid AEAD & dual-sign)`)
console.log(`  merkle fold root: ${root}`)
console.log(`  wall time:        ${wallMs}ms (sum ${sumMs}ms, ${(sumMs / Math.max(1, wallMs)).toFixed(2)}× speedup)`)

if (failed.length || gaps > 0) {
  console.log(`\n✗ cluster-gate: ${failed.length} gate(s) failed, ${gaps} witness gap(s)`)
  process.exit(1)
}
/**
 * "ZERO GAPS" WAS TRUE OF THIS FILE'S OWN LIST AND SILENT ABOUT THE TREE.
 *
 * COMMIT_GATES above is hand-written. The line below used to read "N/N strict gates passed with zero gaps", where
 * both N are its length — a statement that cannot fail, about a list that describes another file. Measured
 * 2026-12-25: the tree holds 101 gates, this list names 48, and 60 are never run here — among them every gate that
 * was refusing. So every push that day printed "zero gaps" while verify:cnsa was red, and the one line a person
 * actually reads said the opposite of the tree.
 *
 * The list is NOT derived away: running all 101 here would mean no commit could land while any gate in the tree
 * refuses, and a pre-commit stage that cannot pass is not a gate, it is a wall. Choosing 48 is legitimate. Claiming
 * zero gaps for the other 60 is not.
 *
 * So the count of the tree is READ, not recomputed: the audit writes it, and a second copy of the universe rule
 * here would be the same defect this comment is about. With no receipt the line says so rather than guessing, and
 * npm run audit:gate-universe is what produces one.
 */
let universeNote = 'the tree is unmeasured — run npm run audit:gate-universe'
try {
  const r = JSON.parse(readFileSync(join(ROOT, '.vitepress/receipts/gate-universe.json'), 'utf8'))
  const notRun = (r.universe ?? 0) - GATES.length
  const refusing = (r.gates ?? []).filter((g) => g.exit !== 0).map((g) => g.gate)
  universeNote = `${notRun} of the tree's ${r.universe} gates were NOT run here` +
    (refusing.length ? ` · refusing as last measured (${String(r.measuredAt).slice(0, 16)}): ${refusing.join(', ')}` : ' · none refusing as last measured')
} catch { /* the note above stands */ }
console.log(`\n✓ cluster-gate: ${GATES.length}/${GATES.length} of its own list passed · ${universeNote}`)
