#!/usr/bin/env node
/**
 * ONE STYLESHEET, BECAUSE THE SELECTORS WERE ALREADY NAMESPACED.
 *
 * Fourteen components each carried a <style scoped> block — 598 lines in all — while the site already had one
 * stylesheet at src/render/ui/style.css. The scoping was redundant: every selector in those blocks is written in the
 * component's own BEM namespace (.global-help__form, .linked-hero-card__title), so it is globally unique by its name
 * and never needed Vue's data attribute to keep it apart. Scoped styling also costs a per-component style tag in the
 * bundle and hides the cascade from anybody reading the sheet.
 *
 * This moves each block into the sheet under a heading that names its component, deletes the block from the component,
 * and leaves the markup untouched. It is a codemod and not a pair of hands: run it again and it finds nothing to move,
 * which is what `npm run verify:css` then holds at zero.
 *
 *   node --experimental-strip-types scripts/tools/consolidate-css.ts           move every block into the sheet
 *   node --experimental-strip-types scripts/tools/consolidate-css.ts --check    count what is still outside the sheet, move nothing
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const DIR = '.vitepress/theme/components'
const SHEET = 'src/render/ui/style.css'
const MARK = '/* === consolidated from components — moved by scripts/tools/consolidate-css.ts, do not re-scope === */'

const blockOf = (src) => {
  const open = src.search(/<style[^>]*>/)
  if (open < 0) return null
  const close = src.indexOf('</style>', open)
  if (close < 0) return null
  const tagEnd = src.indexOf('>', open) + 1
  return { open, close, body: src.slice(tagEnd, close).trim(), whole: src.slice(open, close + '</style>'.length) }
}

const files = readdirSync(join(ROOT, DIR)).filter((f) => f.endsWith('.vue')).sort()
const check = process.argv.includes('--check')
const moved = []

for (const f of files) {
  const path = join(ROOT, DIR, f)
  const src = readFileSync(path, 'utf8')
  const b = blockOf(src)
  if (!b || b.body.length === 0) continue
  moved.push({ f, lines: b.body.split('\n').length, body: b.body })
  if (!check) writeFileSync(path, (src.slice(0, b.open) + src.slice(b.open + b.whole.length)).trimEnd() + '\n')
}

if (check) {
  console.log(`css: ${moved.length} component(s) still carry a style block — ${moved.reduce((n, m) => n + m.lines, 0)} line(s)`)
  process.exit(moved.length === 0 ? 0 : 1)
}

if (moved.length > 0) {
  const sheetPath = join(ROOT, SHEET)
  const sheet = readFileSync(sheetPath, 'utf8')
  const addition = [
    '',
    MARK,
    ...moved.flatMap((m) => ['', `/* ${m.f} — ${m.lines} line(s), moved from a scoped block */`, m.body]),
    '',
  ].join('\n')
  writeFileSync(sheetPath, sheet.trimEnd() + '\n' + addition)
}
console.log(`css: moved ${moved.length} block(s), ${moved.reduce((n, m) => n + m.lines, 0)} line(s), into ${SHEET}`)
