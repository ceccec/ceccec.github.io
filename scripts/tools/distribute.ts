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
 *   node --experimental-strip-types scripts/tools/distribute.ts src/9/1 --report    group, test, print; move nothing
 *   node --experimental-strip-types scripts/tools/distribute.ts src/9/1             move every group that passes
 *   node --experimental-strip-types scripts/tools/distribute.ts --check             recompute the three digit seals
 */
// REFUSES. This tool writes <station>/<group>/index.ts — a NEW module — and src carries exactly UNFOLDED_CENSUS of
// them: 123, the sum of four consecutive Fibonacci terms (55+34+21+13 = F10..F7, src/3/7/index.ts censusBands).
// monolithTargetVsCensusCapacity stops computing the moment that count moves, which drops its witness and the witness
// of theRatchetRecomputesInOptimisationWaves, which raises movie.theorems-drawn-from-a-template past its ratchet.
// Four modules written on 2026-12-25 took the census to 125 and cost three refused commits to find out why.
// weave/compression says "distribute its logic into the SURROUNDING folder indices" — the ones already there.
// Removing this guard without moving the census law first will break the tree in four places at once.
if (!process.argv.includes('--i-have-moved-the-census-law')) {
  console.error('✗ distribute: writing a new module breaks UNFOLDED_CENSUS = 123 (src/3/7/index.ts censusBands).')
  console.error('  weave/compression wants the logic in the SURROUNDING indices, which already exist.')
  console.error('  --report still reads; the write is refused.')
  if (!process.argv.includes('--report')) process.exit(1)
}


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
  // THE THEOREM STATEMENTS. This tree names a theorem with the sentence it asserts, so its statements are the
  // exports whose names run long — everyTheoremInvertsIntoAnInventionComputationallyOverTheWholeCorpus and its
  // kin. They are the mass of every station: src/1/9 sheds 224 lines by constant and helper alone, and the rest
  // of its 2930 is sentences. Length is a structural property here, not a guess about naming.
  ['statements', /^[a-z][A-Za-z0-9]{31,}$/],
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
  console.error('usage: node --experimental-strip-types scripts/tools/distribute.ts src/9/1 [--report]')
  process.exit(2)
}
const REPORT = process.argv.includes('--report')
const file = join(ROOT, station, 'index.ts')
const src = readFileSync(file, 'utf8')
const lines = src.split('\n')

// The import header: every line up to the last top-level import, carried into each new module verbatim.
// THE HEADER IS THE IMPORT LINES, NOT A PREFIX. Taking it as lines 0..last-import swallowed every declaration
// sitting between a late import and the top: src/heaven/core/index.ts imports again at 246, 247 and 248, so a
// 46-line header read as 249 lines, and the four encryption functions at 55, 112, 127 and 140 were written into
// the new module's header AND left in the station — a duplicate body, which canon.duplicate-body-groups caught
// and --check did not, because --check only reproduces the digit seals.
const isImport = (line) => /^import[\s{]/.test(line)
const importIdx = new Set(lines.map((l, i) => (isImport(l) ? i : -1)).filter((i) => i >= 0))
const headerEnd = 0
const header = lines.filter((_, i) => importIdx.has(i)).join('\n')

// Top-level declarations as contiguous blocks: the export line, its preceding comment, and everything until the next
// top-level declaration.
// EVERY TOP-LEVEL DECLARATION, NOT ONLY THE EXPORTED ONES. The first run of this tool moved two bodies out of
// src/1/9 that use TRANSLATION_SLOT_RX — a plain `const` at the file's top level, exported nowhere — and left the
// const behind, because the parser only looked for `export`. The build then threw ReferenceError, and the digit
// seals passed anyway: root() and statement() never walk that path, so a seal is not a substitute for a parser
// that reads what is actually there. A private declaration cannot be imported back, so it MOVES with whatever
// needs it, and when the remainder needs it too the group is held and says so.
const decl = /^export (?:async )?(?:function|const|interface|type|class) ([A-Za-z0-9_]+)|^(?:async )?(?:function|const|let|class|interface|type) ([A-Za-z0-9_]+)/
const starts = []
for (let i = headerEnd; i < lines.length; i++) {
  if (importIdx.has(i)) continue
  const m = decl.exec(lines[i])
  if (!m) continue
  let from = i
  while (from > headerEnd && /^(\/\*|\s*\*|\/\/)/.test(lines[from - 1])) from--
  starts.push({ name: m[1] ?? m[2], from, at: i, exported: Boolean(m[1]) })
}
const blocks = starts.map((s, k) => ({
  name: s.name,
  exported: s.exported,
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

// THE CLOSURE, NOT A GUESS. The first rule here refused any group that named something staying behind, and under it
// src/9/1 could shed four constants out of 3148 lines: seventeen shared helpers held the rest. That rule was wrong.
// A helper used by BOTH sides can still move — the remainder imports it back, and no cycle forms as long as what
// moves needs nothing from what stays. So the group is grown to its TRANSITIVE CLOSURE: every declaration the seed
// names, and everything those name, until it closes. A closure by construction reaches outside itself for nothing,
// which is the property the old rule was trying to test for and could only ever fail.
const bodyOf = (b) => lines.slice(b.from, b.to).join('\n')
const namesIn = (text, own) => [...new Set((text.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? []).filter((id) => nameSet.has(id) && !own.has(id)))]
const byName = new Map(blocks.map((b) => [b.name, b]))

const moved = []
const kept = []
for (const [group, seed] of buckets) {
  const own = new Set(seed.map((b) => b.name))
  const queue = [...own]
  while (queue.length > 0) {
    const b = byName.get(queue.pop())
    if (!b) continue
    for (const id of namesIn(bodyOf(b), own)) {
      own.add(id)
      queue.push(id)
    }
  }
  // SHRINK THE GROUP, DO NOT HOLD IT. A private name the remainder also uses cannot be imported back — moving it is
  // the ReferenceError this tool caused once — but that is a reason to leave THAT name behind, not the whole group.
  // Holding everything kept src/wind/fusion and src/wind/routes/corpus over the line target for two names apiece
  // (FLAGGED, MINES · META_TAGS, searchLightModel, QUANTUM_RAY_KEY). The group shrinks to a fixed point instead: the
  // shared private name goes back, then every declaration whose body reaches it goes back, until nothing stranded is
  // left and the closure is closed again.
  let members = []
  let body = ''
  for (let pass = 0; pass < 32; pass++) {
    members = blocks.filter((b) => own.has(b.name)).sort((a, c) => a.from - c.from)
    if (members.length === 0) break
    body = members.map(bodyOf).join('\n')
    const movedLines = new Set()
    for (const b of members) for (let i = b.from; i < b.to; i++) movedLines.add(i)
    const remainderText = lines.filter((_, i) => !movedLines.has(i)).join('\n')
    const stranded = members
      .filter((b) => !b.exported)
      .filter((b) => new RegExp(`\\b${b.name}\\b`).test(remainderText))
      .map((b) => b.name)
    const reaching = namesIn(body, own)
    if (stranded.length === 0 && reaching.length === 0) break
    for (const n of [...stranded, ...reaching]) own.delete(n)
    let changed = true
    while (changed) {
      changed = false
      for (const b of blocks.filter((x) => own.has(x.name))) {
        if (namesIn(bodyOf(b), own).length > 0) { own.delete(b.name); changed = true }
      }
    }
  }
  members = blocks.filter((b) => own.has(b.name)).sort((a, c) => a.from - c.from)
  body = members.map(bodyOf).join('\n')
  if (members.length === 0) {
    kept.push(`${group}: shrank to nothing — every declaration reaches a name the remainder also uses`)
    continue
  }
  const outside = namesIn(body, own)
  if (outside.length > 0) {
    kept.push(`${group}: closure still reaches ${outside.length} name(s) — ${outside.slice(0, 4).join(', ')}`)
    continue
  }
  const movedCheck = new Set()
  for (const b of members) for (let i = b.from; i < b.to; i++) movedCheck.add(i)
  const remainderCheck = lines.filter((_, i) => !movedCheck.has(i)).join('\n')
  const stillStranded = members.filter((b) => !b.exported).filter((b) => new RegExp(`\\b${b.name}\\b`).test(remainderCheck)).map((b) => b.name)
  if (stillStranded.length > 0) {
    kept.push(`${group}: ${stillStranded.length} private name(s) the remainder also uses — ${stillStranded.slice(0, 4).join(', ')}`)
    continue
  }
  moved.push({ group, bs: members, body, lines: body.split('\n').length, own })
}

// ONE MODULE PER STATION, NOT ONE PER GROUP. The closures OVERLAP by construction — the waves' closure swallows the
// helpers and the constants it leans on — so emitting a file per group would write the same declaration into two
// files, which is exactly the duplicate body canon.duplicate-body-groups is held at zero to prevent. The union is
// taken instead, in the file's own order, and named for the widest closure: one folder, one import path, every
// declaration written once.
if (moved.length > 1) {
  const union = new Set()
  for (const m of moved) for (const b of m.bs) union.add(b.name)
  const members = blocks.filter((b) => union.has(b.name)).sort((a, c) => a.from - c.from)
  const widest = moved.reduce((w, m) => (m.bs.length > w.bs.length ? m : w))
  const body = members.map(bodyOf).join('\n')
  moved.length = 0
  moved.push({ group: widest.group, bs: members, body, lines: body.split('\n').length, own: union })
}

console.log(`${station}: ${blocks.length} declaration(s) · ${moved.length} group(s) movable · ${kept.length} held`)
for (const m of moved) console.log(`  move  ${m.group}: ${m.bs.length} declaration(s), ${m.lines} line(s)`)
for (const k of kept) console.log(`  keep  ${k}`)
if (REPORT || moved.length === 0) process.exit(0)

const drop = new Set()
for (const m of moved) {
  const dir = join(ROOT, station, m.group)
  mkdirSync(dir, { recursive: true })
  // ONE LEVEL DEEPER, NOT A FIXED DEPTH. The module moves from <station>/index.ts to <station>/<group>/index.ts, so
  // every relative path in the header climbs one more step — '../../0' becomes '../../../0'. Setting them all to a
  // computed depth instead, as the first draft did, would have pointed shallow and deep imports alike at one level
  // and broken whichever was not that deep.
  const header = lines.filter((_, i) => importIdx.has(i)).join('\n').replace(/from '((?:\.\.\/)+)/g, (_, up) => `from '../${up}`)
  writeFileSync(join(dir, 'index.ts'), `${header}\n\n${m.body.trimEnd()}\n`)
  for (const b of m.bs) for (let i = b.from; i < b.to; i++) if (!importIdx.has(i)) drop.add(i)
}
const remaining = lines.filter((_, i) => !drop.has(i)).join('\n').trimEnd()
// WHAT STAYS STILL USES WHAT LEFT. A shared helper is shared: the remainder names it too, and a barrel that only
// re-exports gives the remainder no binding to call. Each moved name the remaining text still mentions is imported
// back, so the station reads exactly as it did before — and the re-export keeps the public surface identical, which
// is what every consumer and every seal depends on.
const stillUsed = moved
  .flatMap((m) => m.bs.map((b) => b.name))
  .filter((n) => new RegExp(`\\b${n}\\b`).test(remaining))
  .sort()
const backImports = moved
  .map((m) => {
    const mine = stillUsed.filter((n) => m.own.has(n))
    return mine.length > 0 ? `import { ${mine.join(', ')} } from './${m.group}/index.ts'` : ''
  })
  .filter(Boolean)
  .join('\n')
const barrel = moved.map((m) => `export * from './${m.group}/index.ts'`).join('\n')
writeFileSync(
  file,
  `${backImports ? `${backImports}\n` : ''}${remaining}\n\n// The logic distributed out of this station; every export above and below is reached by the same path as before.\n${barrel}\n`,
)
console.log(`  wrote ${moved.length} module(s), imported ${stillUsed.length} name(s) back, and the barrel`)
console.log('  now run: node --experimental-strip-types scripts/tools/distribute.ts --check')
