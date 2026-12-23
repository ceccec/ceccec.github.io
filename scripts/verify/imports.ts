/**
 * EVERY RELATIVE IMPORT MUST RESOLVE — the gate that was missing.
 *
 * A folder rename left the solver's browser page (a .vue since purged — a foreign design
 * system on a 404 route) importing `../../universal-solver/index` after that folder became
 * `../../universal`. Its path is deliberately not written here: a dead path in a comment is
 * still a dead path, and paths.dead-strings reads comments too. The dev
 * server returned 500 on every page. `check:types` was green. All five verification
 * gates were green. Nothing caught it, because the rewriter handled `.ts` and skipped
 * `.vue`, and no gate resolves Vue imports.
 *
 * This walks src and .vitepress, extracts every RELATIVE specifier from .ts/.mts/.vue,
 * and resolves it the way the bundler will — file, extension, or folder index. An
 * unresolvable specifier fails the build.
 *
 * Cheaper than `docs:build` and catches the same class: a rename that half-lands.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { stripNonCode } from './corpus.ts'
import { ratchet, everyRatchet } from './status.ts'

/** Directory names never walked. Matched as SEGMENTS, not substrings: this repository
 *  is named "ceccec.github.io", which CONTAINS ".git" — a substring test would exclude
 *  every path in the tree and the walk would never recurse. */
const SKIP = new Set(['node_modules', 'cache', 'dist', '.git', '.temp', '.lake']) // .lake — Lake build output under src/heaven/compute, not source
const CODE = /\.(ts|mts|vue)$/
const CANDIDATE_SUFFIXES = ['', '.ts', '.mts', '.vue', '.js', '.mjs', '/index.ts', '/index.mts', '/index.vue']

export type Unresolved = { file: string; spec: string; line: number }

export function sources(root: string, dirs: readonly string[]): string[] {
  const out: string[] = []
  const walk = (dir: string) => {
    let entries: string[] = []
    try {
      entries = readdirSync(dir)
    } catch {
      return
    }
    for (const entry of entries) {
      const p = join(dir, entry)
      let st
      try {
        st = statSync(p)
      } catch {
        continue
      }
      if (st.isDirectory()) {
        if (!SKIP.has(entry)) walk(p)
      } else if (CODE.test(entry)) out.push(p)
    }
  }
  for (const d of dirs) walk(join(root, d))
  return out
}

/**
 * Strip line comments, block comments and nested quotes so an import mentioned INSIDE a
 * comment or a string is not read as one. Both occur here: a doc comment showing
 * `export { x } from '../../a/b'`, and `twin.includes("from '../../src/1/9'")` in a gate
 * that checks for an import as text.
 */
// stripNonCode moved to ./corpus.ts — it was defined here and again in mcp-transport.ts while the gate
// that needed it most (guards.ts, the caps scanner) had none. One definition, imported by each.

/** Relative specifiers only — bare package names are the resolver's business, not ours. */
function specifiers(text: string): { spec: string; line: number }[] {
  const found: { spec: string; line: number }[] = []
  text.split('\n').map(stripNonCode).forEach((l, i) => {
    for (const re of [/\bfrom\s*['"]([^'"]+)['"]/g, /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g]) {
      for (const m of l.matchAll(re)) {
        const spec = m[1]!
        if (spec.startsWith('.')) found.push({ spec, line: i + 1 })
      }
    }
  })
  return found
}

/** The file a relative specifier lands on, resolved the way the bundler will — or null. */
function resolvedPath(fromFile: string, spec: string): string | null {
  const base = resolve(dirname(fromFile), spec)
  for (const suffix of CANDIDATE_SUFFIXES) {
    const candidate = base + suffix
    if (!existsSync(candidate)) continue
    try {
      if (statSync(candidate).isFile()) return candidate
    } catch {
      continue
    }
  }
  return null
}

function resolves(fromFile: string, spec: string): boolean {
  return resolvedPath(fromFile, spec) !== null
}

/**
 * A RESOLVED IMPORT CAN STILL BREAK THE MODULE — the second gate that was missing.
 *
 * `import { Discovery } from '../../3/7/index.ts'` resolves, type-checks and erases cleanly under
 * tsc and esbuild, which drop an import of a name used only in type position. Node's own type
 * stripping does not: it keeps the import, and because src/3/7 exports Discovery with `export type`,
 * the module throws `does not provide an export named 'Discovery'` before a line of it runs. Every
 * gate in this repository runs under --experimental-strip-types, so such a file is unloadable by all
 * of them — and src/ledger carried exactly that from 2026-10-03 until it was found by accident,
 * because nothing imported either file and so nothing ever said so.
 *
 * check:types cannot see this class and resolution cannot either: the specifier is fine, the name is
 * exported, and only the KIND of export is wrong for the way it is imported.
 */
export type TypeAsValue = { file: string; line: number; name: string; spec: string }

/** The names a module exports ONLY as types — `export type {…}`, `export type X =`, `export interface X`
 *  — less any it also exports as a value, since a name exported both ways imports as a value fine. */
function typeOnlyExports(text: string): Set<string> {
  const names = new Set<string>()
  const add = (list: string) => {
    for (const part of list.split(',')) {
      const name = part.trim().split(/\s+as\s+/).pop()?.trim()
      if (name) names.add(name)
    }
  }
  for (const m of text.matchAll(/export\s+type\s*\{([^}]*)\}/g)) add(m[1]!)
  for (const m of text.matchAll(/^export\s+(?:type|interface)\s+([A-Za-z_$][\w$]*)/gm)) names.add(m[1]!)
  // A value export of the same name cancels it — including `export { type A, B }`, where only B is a value.
  for (const m of text.matchAll(/^export\s*\{([^}]*)\}/gm)) {
    for (const part of m[1]!.split(',')) {
      const trimmed = part.trim()
      if (!trimmed || /^type\s/.test(trimmed)) continue
      const name = trimmed.split(/\s+as\s+/).pop()?.trim()
      if (name) names.delete(name)
    }
  }
  for (const m of text.matchAll(/^export\s+(?:async\s+)?(?:const|function|class|let|var)\s+([A-Za-z_$][\w$]*)/gm)) names.delete(m[1]!)
  return names
}

export function findTypeOnlyValueImports(root: string = process.cwd()): TypeAsValue[] {
  const bad: TypeAsValue[] = []
  const typeExports = new Map<string, Set<string>>()
  const exportsOf = (file: string): Set<string> => {
    const held = typeExports.get(file)
    if (held) return held
    let text = ''
    try {
      text = readFileSync(file, 'utf8')
    } catch {
      /* unreadable: nothing to claim about it */
    }
    const set = typeOnlyExports(text)
    typeExports.set(file, set)
    return set
  }
  for (const file of sources(root, ['src', '.vitepress'])) {
    let text = ''
    try {
      text = readFileSync(file, 'utf8')
    } catch {
      continue
    }
    const code = text.split('\n').map(stripNonCode).join('\n')
    for (const m of code.matchAll(/import\s+(type\s+)?\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g)) {
      if (m[1]) continue // already `import type` — erased by every stripper, including Node's
      const spec = m[3]!
      if (!spec.startsWith('.') || /\.vue$/.test(spec)) continue
      const target = resolvedPath(file, spec)
      if (!target || !/\.m?ts$/.test(target)) continue
      const typeOnly = exportsOf(target)
      if (typeOnly.size === 0) continue
      const line = code.slice(0, m.index).split('\n').length
      for (const part of m[2]!.split(',')) {
        const trimmed = part.trim()
        if (!trimmed || /^type\s/.test(trimmed)) continue
        const name = trimmed.split(/\s+as\s+/)[0]!.trim()
        if (typeOnly.has(name)) bad.push({ file: relative(root, file), line, name, spec })
      }
    }
  }
  return bad
}

export function findUnresolvedImports(root: string = process.cwd()): Unresolved[] {
  const bad: Unresolved[] = []
  for (const file of sources(root, ['src', '.vitepress'])) {
    let text = ''
    try {
      text = readFileSync(file, 'utf8')
    } catch {
      continue
    }
    for (const { spec, line } of specifiers(text)) {
      if (!resolves(file, spec)) bad.push({ file: relative(root, file), spec, line })
    }
  }
  return bad
}

/** Highest count tolerated. Lower it as files are fixed; never raise it. The remainder
 *  are in .vue components nothing imports — real breakage in dead code, which is why the
 *  site still renders. */

export function assertImportsResolve(): void {
  everyRatchet(() => {
    const bad = findUnresolvedImports()
    for (const b of bad.slice(0, 20)) console.log(`  ${b.file}:${b.line}  ->  ${b.spec}`)
    console.log(ratchet('imports.unresolved', bad.length, {
      evidence: () => bad.map((b) => `${b.file}:${b.line}  ->  ${b.spec}`),
      law: 'every relative specifier resolves to a file the bundler will find: a rename that half-lands returns 500 on every page while check:types stays green',
    }))
    if (bad.length > 20) console.log(`  ...and ${bad.length - 20} more`)
    // The same walk answers the second question, so it is asked here rather than in a gate of its own:
    // every import resolves, AND every name imported as a value is exported as one.
    const typed = findTypeOnlyValueImports()
    for (const t of typed) console.log(`  ${t.file}:${t.line}  ${t.name} is a type-only export of ${t.spec}`)
    console.log(ratchet('imports.type-as-value', typed.length, {
      evidence: () => typed.map((t) => `${t.file}:${t.line}  ${t.name}  <- ${t.spec}`),
      law: 'a name imported as a value must be exported as a value: Node keeps the import that tsc erases',
    }))
  })
}
