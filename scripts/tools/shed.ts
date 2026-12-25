#!/usr/bin/env node

// REFUSES. The block splitter below finds a declaration's end by scanning for the next line that LOOKS like another
// declaration, and it does not count braces. src/wind/routes/corpus holds `const papers = staticPages().map(...)`
// inside a function body; a line like that ends the block early, half a function moves and the half left behind is
// 'ReferenceError: papers is not defined' — found only by running the trinity, after every other invariant passed.
// The repo already walks braces correctly in src/pair/enforcement/gates/strict/scan/index.ts; this must use that
// before it writes anything again. What it did get right is kept: the census is never changed, types travel as
// types, a name the target already binds is skipped, a bare re-export ends a block, and the smallest sufficient
// closed group moves so the target keeps its own line budget.
if (!process.argv.includes('--braces-are-counted-now')) {
  console.error('✗ shed: the block splitter does not count braces and has cut a function body before.')
  console.error('  use the brace walk in src/pair/enforcement/gates/strict/scan/index.ts first.')
  process.exit(1)
}

// Shed lines from an over-target index INTO AN EXISTING SIBLING INDEX. weave/compression says "distribute its logic
// into the surrounding folder indices", and surrounding means the indices that are already there: src carries exactly
// UNFOLDED_CENSUS = 123 index.ts modules, the sum of four consecutive Fibonacci terms (55+34+21+13), and
// monolithTargetVsCensusCapacity stops computing the moment that count moves — which is what a new subfolder does.
// So nothing new is created here. The fewest leaf declarations move, the source re-exports them so its public
// surface is unchanged, and it imports back whatever the remainder still names.
//
//   node --experimental-strip-types scripts/tools/shed.ts <source-dir> <target-dir> <line-target> [--write]
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [, , srcDir, dstDir, limitArg, ...rest] = process.argv
const write = rest.includes('--write')
const limit = Number(limitArg)
if (!srcDir || !dstDir || !Number.isFinite(limit)) {
  console.error('  usage: node --experimental-strip-types scripts/tools/shed.ts <source-dir> <target-dir> <line-target> [--write]')
  process.exit(1)
}

const srcFile = join(srcDir, 'index.ts')
const dstFile = join(dstDir, 'index.ts')
const srcLines = readFileSync(srcFile, 'utf8').split('\n')

const DECL = /^export (?:async )?(?:function|const|class|type|interface|enum) ([A-Za-z0-9_$]+)/
const PRIV = /^(?:async )?(?:function|const|class|type|interface|enum) ([A-Za-z0-9_$]+)/
const isImport = (l) => /^import[\s{]/.test(l)
const importIdx = new Set(srcLines.map((l, i) => (isImport(l) ? i : -1)).filter((i) => i >= 0))

const blocks = []
for (let i = 0; i < srcLines.length; i++) {
  if (importIdx.has(i)) continue
  const m = DECL.exec(srcLines[i]) ?? PRIV.exec(srcLines[i])
  if (!m) continue
  let from = i
  const floor = blocks.length > 0 ? blocks[blocks.length - 1].to : 0
  while (from > floor && /^(\/\*|\s*\*|\/\/)/.test(srcLines[from - 1])) from--
  let to = i + 1
  // A BLOCK ENDS AT THE NEXT DECLARATION OR AT A BARE RE-EXPORT. src/wind/routes/corpus already carried
  // 'export { resolveZeitwerkRegistryEntry, zeitwerkPort } from ../automount/index.ts'; swallowed into the body above
  // it, that line travelled into automount and re-exported automount's own names from itself — 'Duplicate export'.
  const REEXPORT = /^export\s*(?:\{|\*)/
  while (to < srcLines.length && !(DECL.test(srcLines[to]) || PRIV.test(srcLines[to]) || isImport(srcLines[to]) || REEXPORT.test(srcLines[to]))) to++
  let back = to
  while (back > i + 1 && /^(\/\*|\s*\*|\/\/|\s*$)/.test(srcLines[back - 1])) back--
  blocks.push({ name: m[1], from, to: back, exported: DECL.test(srcLines[i]), isType: /^export\s+(?:type|interface)\s/.test(srcLines[i]) || /^(?:type|interface)\s/.test(srcLines[i]) })
  i = back - 1
}

const declared = new Set(blocks.map((b) => b.name))
const bodyOf = (b) => srcLines.slice(b.from, b.to).join('\n')
const refs = (text) => [...new Set([...text.matchAll(/\b([A-Za-z_$][A-Za-z0-9_$]*)\b/g)].map((m) => m[1]))]

// A CLOSURE, NOT A LEAF. Thirty leaf exports of src/wind/routes/corpus came to 516 lines against a budget of 898,
// and the obvious patch — let the target import what stays behind — makes a cycle, because the source re-exports the
// moved names and that is an edge back. So a group moves only when it is closed: every local name its bodies reach is
// inside the group, and no private member of it is named by the text that remains.
// THE TARGET'S OWN NAMES ARE OFF LIMITS. src/wind/routes/automount already declares zeitwerkPort, and moving a
// declaration of the same name into it is 'Duplicate export'. A name the target already binds is never chosen.
const dstRaw = readFileSync(dstFile, 'utf8')
const dstBound = new Set([
  ...[...dstRaw.matchAll(/^import\s+(?:type\s+)?\{([^}]*)\}/gm)].flatMap((m) => m[1].split(',').map((n) => n.replace(/\s+as\s+.*/, '').replace(/\btype\b/, '').trim())),
  ...[...dstRaw.matchAll(/^export (?:async )?(?:function|const|class|type|interface|enum) ([A-Za-z0-9_$]+)/gm)].map((m) => m[1]),
  ...[...dstRaw.matchAll(/^(?:async )?(?:function|const|class|type|interface|enum) ([A-Za-z0-9_$]+)/gm)].map((m) => m[1]),
].filter(Boolean))

const byName = new Map(blocks.map((b) => [b.name, b]))
const closureOf = (seed) => {
  const own = new Set([seed.name])
  const queue = [seed.name]
  while (queue.length > 0) {
    const b = byName.get(queue.pop())
    if (!b) continue
    for (const n of refs(bodyOf(b))) if (declared.has(n) && !own.has(n)) { own.add(n); queue.push(n) }
  }
  return own
}
const closed = []
for (const seed of blocks.filter((b) => b.exported)) {
  const own = closureOf(seed)
  const members = blocks.filter((b) => own.has(b.name)).sort((a, c) => a.from - c.from)
  const text = members.map(bodyOf).join('\n')
  if (refs(text).some((n) => declared.has(n) && !own.has(n))) continue
  if (members.some((b) => dstBound.has(b.name))) continue
  const movedLines = new Set()
  for (const b of members) for (let i = b.from; i < b.to; i++) movedLines.add(i)
  const rest = srcLines.filter((_, i) => !movedLines.has(i)).join('\n')
  if (members.filter((b) => !b.exported).some((b) => new RegExp(`\\b${b.name}\\b`).test(rest))) continue
  closed.push({ members, lines: members.reduce((n, b) => n + (b.to - b.from), 0), own })
}

const need = srcLines.length - limit
const picked = new Set()
const chosen = []
let shed = 0
// THE SMALLEST SUFFICIENT GROUP, AND NEVER PAST THE TARGET'S OWN BUDGET. Largest-first moved 1483 lines out of
// src/wind/fusion to cover 70 and pushed src/wind/site from 1988 to 3581 — one file under the target at the cost of
// another going over. A group that alone covers the budget is taken alone; otherwise the smallest accumulate, and
// nothing is taken that would carry the target past the same limit.
const dstLineCount = dstRaw.split('\n').length
const room = limit - dstLineCount
const ascending = [...closed].sort((a, c) => a.lines - c.lines)
const single = ascending.find((g) => g.lines >= need && g.lines <= room)
for (const group of single ? [single] : ascending) {
  if (shed >= need) break
  const fresh = group.members.filter((b) => !picked.has(b.name))
  if (fresh.length === 0) continue
  const add = fresh.reduce((n, b) => n + (b.to - b.from), 0)
  if (shed + add > room) continue
  for (const b of fresh) { picked.add(b.name); chosen.push(b); shed += b.to - b.from }
}
chosen.sort((a, c) => a.from - c.from)

console.log(`  ${srcFile}: ${srcLines.length} lines, target ${limit}, must shed ${need}`)
console.log(`  ${blocks.length} declaration(s) · ${closed.length} closed group(s) · ${chosen.length} chosen, ${shed} line(s) · the target has room for ${room}`)
if (shed < need) { console.log('  NOT ENOUGH: the closed groups do not cover the budget'); process.exit(1) }

// EVERY NAME CHOSEN MUST APPEAR IN WHAT IS WRITTEN. Three defects in a row got past a passing run and were only found
// by importing the module afterwards: a swallowed re-export, a type re-emitted as a value, and a block whose leading
// comment pushed its start behind its end so the body came out empty while the lines were dropped anyway. A moved
// name that is not in the moved text is a deletion, so it stops here.
const writtenText = chosen.map(bodyOf).join('\n')
const vanished = chosen.filter((b) => !new RegExp(`\\b${b.name}\\b`).test(writtenText)).map((b) => b.name)
if (vanished.length > 0) {
  console.log(`  REFUSED: ${vanished.length} chosen name(s) are not in the text that would be written — ${vanished.slice(0, 5).join(', ')}`)
  process.exit(1)
}
const empty = chosen.filter((b) => b.to <= b.from).map((b) => b.name)
if (empty.length > 0) { console.log(`  REFUSED: ${empty.length} block(s) measured empty — ${empty.slice(0, 5).join(', ')}`); process.exit(1) }
if (!write) { console.log('  (report only — pass --write)'); process.exit(0) }

// what the moved bodies need from the source's own import header
const movedText = chosen.map(bodyOf).join('\n')
const movedNames = new Set(chosen.filter((b) => b.exported).map((b) => b.name))
const wanted = new Set(refs(movedText))
// A NAME, NOT A LINE. The first form filtered whole import lines and added one the target already had in another
// spelling: src/wind/site already bound buildMatrix, and a second import of it is 'Identifier has already been
// declared'. What the target needs is only the names it does not already bind.
const neededImports = [...importIdx].sort((a, c) => a - c).map((i) => srcLines[i]).map((line) => {
  const from = /from '([^']+)'/.exec(line)?.[1]
  if (!from) return ''
  const names = [...(line.matchAll(/[{,]\s*((?:type\s+)?[A-Za-z0-9_$]+)/g))].map((m) => m[1].trim())
  const missing = names.filter((n) => { const bare = n.replace(/^type\s+/, ''); return wanted.has(bare) && !dstBound.has(bare) })
  if (missing.length === 0) return ''
  // KEEP THE FORM. 'import type { MindMatrix }' re-emitted as 'import { MindMatrix }' asks a type-only export for a
  // value and the module does not provide one; and the same line did not match the already-bound scan, so the name
  // arrived twice. The original line's own prefix is carried over.
  const prefix = /^import\s+type\s/.test(line) ? 'import type' : 'import'
  return `${prefix} { ${missing.join(', ')} } from '${from}'`
}).filter(Boolean)

const dstText = dstRaw
const dstLines = dstText.split('\n')
let dstHeaderEnd = 0
for (let i = 0; i < dstLines.length; i++) if (isImport(dstLines[i])) dstHeaderEnd = i + 1
const dstOut = [
  ...dstLines.slice(0, dstHeaderEnd),
  ...neededImports.filter((l) => !dstText.includes(l)),
  ...dstLines.slice(dstHeaderEnd),
  '',
  `// Shed from ${srcDir}/index.ts under weave/compression: the census is fixed at UNFOLDED_CENSUS index.ts modules,`,
  '// so logic moves into a surrounding index that already exists and never into a new one.',
  movedText.trimEnd(),
  '',
].join('\n')

const dropped = new Set()
for (const b of chosen) for (let i = b.from; i < b.to; i++) dropped.add(i)
const remaining = srcLines.filter((_, i) => !dropped.has(i)).join('\n').trimEnd()
// A TYPE IS IMPORTED AND RE-EXPORTED AS A TYPE. CorpusGridItem is 'export type', and asking for it with a value
// import is 'does not provide an export named' under --experimental-strip-types, which is how the first two writes
// of this file failed after every other invariant passed.
const typeNames = new Set(chosen.filter((b) => b.isType).map((b) => b.name))
const stillUsed = [...movedNames].filter((n) => new RegExp(`\\b${n}\\b`).test(remaining)).sort()
const stillUsedTypes = stillUsed.filter((n) => typeNames.has(n))
const stillUsedValues = stillUsed.filter((n) => !typeNames.has(n))
const movedTypes = [...movedNames].filter((n) => typeNames.has(n)).sort()
const movedValues = [...movedNames].filter((n) => !typeNames.has(n)).sort()
const rel = `${srcDir.split('/').map(() => '..').slice(1).join('/')}/${dstDir.split('/').slice(1).join('/')}/index.ts`
    .replace(/^\.\.\//, './').replace('./src/', '../')
const relPath = `${'../'.repeat(srcDir.split('/').length - 1)}${dstDir.split('/').slice(1).join('/')}/index.ts`
const srcOut = [
  stillUsedTypes.length > 0 ? `import type { ${stillUsedTypes.join(', ')} } from '${relPath}'` : '',
  stillUsedValues.length > 0 ? `import { ${stillUsedValues.join(', ')} } from '${relPath}'` : '',
  remaining,
  '',
  '// Shed into a surrounding index; re-exported here so the public surface is byte-identical to before the move.',
  movedTypes.length > 0 ? `export type { ${movedTypes.join(', ')} } from '${relPath}'` : '',
  movedValues.length > 0 ? `export { ${movedValues.join(', ')} } from '${relPath}'` : '',
  '',
].filter((p) => p !== '').join('\n')

writeFileSync(dstFile, dstOut)
writeFileSync(srcFile, srcOut)
console.log(`  moved ${chosen.length} name(s) into ${dstFile} · imported ${stillUsed.length} back · re-exported all`)
console.log(`  ${srcFile} is now ${srcOut.split('\n').length} lines · ${dstFile} is ${dstOut.split('\n').length} lines`)
