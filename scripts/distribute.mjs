#!/usr/bin/env node
/**
 * DISTRIBUTE A STATION'S LOGIC INTO ITS OWN FOLDERS, WITHOUT MOVING A SINGLE ADDRESS.
 *
 * weave/compression refuses three station files for being monoliths — src/4/6 at 970 109 bytes, src/9/1 at 276 172 and
 * src/1/9 at 348 895 — and the tree's law is that every module it owns is an index.ts in its own folder (zero
 * exceptions: the three non-index files a disk scan finds are inside .lake, which .gitignore excludes and git does not
 * track). So the distribution is into sub-folders of the station, with the station's index.ts left as the barrel that
 * re-exports them. Every import path a consumer uses stays exactly as it was.
 *
 * src/0's contract for editors binds this move: "Preserve baselines byte-for-byte — relocations must not change any
 * computed UUID or root." The digit seals before this ran are
 *   1 → a24fe5d3-1b30-8ba9-b2c9-c73b6f10e783   4 → 938fb0e7-ce07-8109-81f2-37a35246f211
 *   9 → 1d2fba6b-1369-84df-bbe6-5c1e4ff9c756
 * and --check after a move recomputes them. A move that changes one is not a move; it is a break, and the tool says so
 * rather than leaving it to a gate to find later.
 *
 * SAFETY, BY CONSTRUCTION: a group is moved only when nothing in it names a declaration that stays behind. The blocks
 * are contiguous line ranges with their own comments, carried over verbatim together with the file's import header, so
 * no body is rewritten and canon.duplicate-body-groups cannot rise. A group that fails the test is left where it is,
 * with the names that hold it there printed — a file left behind for a stated reason is a finding; one moved blind is
 * a bug with a seal on it.
 *
 *   node scripts/distribute.mjs src/9/1 --report    group, test, print; move nothing
 *   node scripts/distribute.mjs src/9/1             move every group that passes
 *   node scripts/distribute.mjs --check             recompute the three digit seals
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, dirname } from 'node:path'

const ROOT = process.cwd()
const SEALS = { 1: 'a24fe5d3-1b30-8ba9-b2c9-c73b6f10e783', 4: '938fb0e7-ce07-8109-81f2-37a35246f211', 9: '1d2fba6b-1369-84df-bbe6-5c1e4ff9c756' }

// The groups, named after what the station itself calls these exports. A name that matches none stays in the barrel.
const GROUPS = [
  ['waves', /^discoveredTheoremsWave/],
  ['discoveries', /^(DiscoveryRow|discoveryDomain|latestDiscoveries|discoveriesRankedByDegree|topDiscoveries|computeTheoremDegree)/],
  ['constants', /^[A-Z][A-Z0-9_]+$/],
  // The shared helpers the waves lean on. They are the ROOT the trinity points at: until they stand in their own
  // module, nothing that uses them can leave the monolith, and a group of theorem statements is only ever "held".
  ['kernel', /^(sealFold|tkClass|tkPair|tkFold|classSizes|classSum)/],
]

if (process.argv.includes('--check')) {
  const out = execFileSync('node', ['--experimental-strip-types', '-e', `
    (async () => { for (const d of ['1','4','9']) {
      try { const m = await import('./src/' + d + '/index.ts')
        const r = typeof m.root === 'function' ? m.root() : m.root
        console.log('DIGIT ' + d + ' ' + r)
      } catch (e) { console.log('DIGIT ' + d + ' ERROR ' + String(e.message).slice(0, 80)) }
    } })()`], { cwd: ROOT, encoding: 'utf8' })
  let bad = 0
  for (const line of out.split('\n').filter((l) => l.startsWith('DIGIT '))) {
    const [, d, got] = line.split(' ')
    const want = SEALS[d]
    const ok = got === want
    if (!ok) bad++
    console.log(`  ${ok ? '✓' : '✗'} digit ${d}: ${got}${ok ? '' : ` — expected ${want}`}`)
  }
  process.exit(bad === 0 ? 0 : 1)
}

const station = process.argv[2]
if (!station) {
  console.error('usage: node scripts/distribute.mjs src/9/1 [--report]')
  process.exit(2)
}
const REPORT = process.argv.includes('--report')
const file = join(ROOT, station, 'index.ts')
const src = readFileSync(file, 'utf8')
const lines = src.split('\n')

// The import header: every line up to the last top-level import, carried into each new module verbatim.
let headerEnd = 0
for (let i = 0; i < lines.length; i++) if (/^import[\s{]/.test(lines[i])) headerEnd = i + 1
const header = lines.slice(0, headerEnd).join('\n')

// Top-level declarations as contiguous blocks: the export line, its preceding comment, and everything until the next
// top-level declaration.
const decl = /^export (?:async )?(?:function|const|interface|type|class) ([A-Za-z0-9_]+)/
const starts = []
for (let i = headerEnd; i < lines.length; i++) {
  const m = decl.exec(lines[i])
  if (!m) continue
  let from = i
  while (from > headerEnd && /^(\/\*|\s*\*|\/\/)/.test(lines[from - 1])) from--
  starts.push({ name: m[1], from, at: i })
}
const blocks = starts.map((s, k) => ({
  name: s.name,
  from: s.from,
  to: k + 1 < starts.length ? starts[k + 1].from : lines.length,
}))
const nameSet = new Set(blocks.map((b) => b.name))
const groupOf = (name) => GROUPS.find(([, re]) => re.test(name))?.[0] ?? null

const buckets = new Map()
for (const b of blocks) {
  const g = groupOf(b.name)
  if (!g) continue
  if (!buckets.has(g)) buckets.set(g, [])
  buckets.get(g).push(b)
}

const moved = []
const kept = []
for (const [group, bs] of buckets) {
  const own = new Set(bs.map((b) => b.name))
  const body = bs.map((b) => lines.slice(b.from, b.to).join('\n')).join('\n')
  const outside = [...new Set((body.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? []).filter((id) => nameSet.has(id) && !own.has(id)))]
  if (outside.length > 0) {
    kept.push(`${group}: held by ${outside.length} name(s) that stay behind — ${outside.slice(0, 4).join(', ')}`)
    continue
  }
  moved.push({ group, bs, body, lines: body.split('\n').length })
}

console.log(`${station}: ${blocks.length} declaration(s) · ${moved.length} group(s) movable · ${kept.length} held`)
for (const m of moved) console.log(`  move  ${m.group}: ${m.bs.length} declaration(s), ${m.lines} line(s)`)
for (const k of kept) console.log(`  keep  ${k}`)
if (REPORT || moved.length === 0) process.exit(0)

const drop = new Set()
for (const m of moved) {
  const dir = join(ROOT, station, m.group)
  mkdirSync(dir, { recursive: true })
  const depth = station.split('/').length + 1
  const up = '../'.repeat(depth)
  writeFileSync(
    join(dir, 'index.ts'),
    `${header.replace(/from '(\.\.\/)+/g, (s) => s.replace(/(\.\.\/)+/, '../'.repeat(depth)))}\n\n${m.body.trimEnd()}\n`,
  )
  for (const b of m.bs) for (let i = b.from; i < b.to; i++) drop.add(i)
}
const remaining = lines.filter((_, i) => !drop.has(i)).join('\n').trimEnd()
const barrel = moved.map((m) => `export * from './${m.group}/index.ts'`).join('\n')
writeFileSync(file, `${remaining}\n\n// The logic distributed out of this monolith; every export above and below is reached by the same path as before.\n${barrel}\n`)
console.log(`  wrote ${moved.length} module(s) and the barrel — now run: node scripts/distribute.mjs --check`)
