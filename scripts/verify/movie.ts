/**
 * THE MOVIE IS A VISUAL PROOF ONLY WHERE WHAT IT SHOWS COULD HAVE COME OUT FALSE.
 *
 * The author calls the movie the visual proof of everything. An audit read every scene and found the proof
 * mostly decorative: flags that compare an expression with itself, addresses minted by toUuid and then
 * checked for being addresses, facets written `on: true`, and constant booleans named like measurements.
 * None of those can go off, so none of them proves what the scene beside it draws. And one scene draws the
 * opposite of a law the corpus computes: the vortex strokes join the doubling orbit and the 3-6-9 axis into
 * one tour, while theVortexNeverTouchesTheAxisAndReflectionIsTheOnlyBridge shows doubling never leaves the
 * units and the axis is reached only by reflection.
 *
 * Two ratchets, so the movie can only get more honest:
 *   movie.cannot-fail          — sites in the movie's own code that cannot come out false
 *   movie.orbit-joins-the-axis — painter tours that run the doubling orbit straight into the axis
 *
 * The files are found, not listed: everything under src/thunder/movie, and every .vitepress lib or theme
 * component whose name says movie. The orbit and the axis are read from the fold that computes them, never
 * typed here. Like the tautology catcher, this counts SHAPES — a site it finds cannot fail; a site it misses
 * is not thereby measured.
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { createRequire } from 'node:module'
import { ANIMATION_DESIGN, animationScss, type KernelTheoremRecord } from '../../src/quantum/wind/geometry/index.ts'
import { theMovieCarriesEveryKernelTheoremInOneCycle, theMovieTurnsByTheAnglesTheTheoremsDecide, theMoviePixelsCarryTheEntanglementOfTheirSuperposition } from '../../src/quantum/index.ts'
import { ratchet, everyRatchet, decided } from './status.ts'
import { VORTEX_SEQUENCE } from '../../src/0/index.ts'
import { theVortexNeverTouchesTheAxisAndReflectionIsTheOnlyBridge } from '../../src/quantum/dynamics/index.ts'
import { vortexStrokeKinds } from '../../src/mountain/vortex/index.ts'
import { proofAnimations } from '../../src/thunder/waves/index.ts'

const ROOT = process.cwd()

export type MovieSite = { file: string; line: number; shape: string; text: string }

function walk(dir: string, keep: (p: string) => boolean, out: string[] = []): string[] {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e)
    if (statSync(p).isDirectory()) walk(p, keep, out)
    else if (keep(p)) out.push(p)
  }
  return out
}

/** The movie's own code: its folder, plus the .vitepress files named for it. */
export function movieFiles(root: string = ROOT): string[] {
  const code = (p: string) => p.endsWith('.ts') || p.endsWith('.vue')
  return [
    ...walk(join(root, 'src/thunder/movie'), code),
    ...walk(join(root, '.vitepress/lib'), (p) => code(p) && /movie/i.test(p.split('/').pop()!)),
    ...walk(join(root, '.vitepress/theme/components'), (p) => code(p) && /movie/i.test(p.split('/').pop()!)),
  ].sort()
}

/** Code only: a shape inside a comment is prose, not a flag. */
function codeLines(text: string): string[] {
  let inBlock = false
  return text.split('\n').map((line) => {
    let out = ''
    for (let i = 0; i < line.length; i++) {
      if (inBlock) { if (line.startsWith('*/', i)) { inBlock = false; i++ } continue }
      if (line.startsWith('/*', i)) { inBlock = true; i++; continue }
      if (line.startsWith('//', i)) break
      out += line[i]
    }
    return out
  })
}

const SHAPES: { shape: string; re: RegExp }[] = [
  // the same call on both sides — f(x) === f(x) is true for every x
  { shape: 'a call compared with itself', re: /(?<![\w$.])([A-Za-z_$][\w$.]*\([^()]*\))\s*===\s*\1(?![\w$(.])/g },
  // the same name on both sides
  { shape: 'a name compared with itself', re: /(?<![\w$.])([A-Za-z_$][\w$.]*)\s*===\s*\1(?![\w$(.])/g },
  // an address just minted, then checked for being an address — true by construction
  { shape: 'a minted address checked for being an address', re: /isUuid\(\s*(?:toUuid|merkleFold)\(/g },
  // a facet written as a literal
  { shape: 'a facet written as a literal', re: /\bon:\s*(?:true|false)\s*(?=[,}\n]|$)/g },
]

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** ONE HARMONIC HUE. Every colour the movie paints is the A432 anchor (A432_HUE = 432 mod 360) turned by a law: the
 *  golden step quantumScaleHue(n), a station offset, or an offset from a hue already derived that way. A hue MINTED
 *  anywhere else — `seedFromText(x) % 360`, a frequency mod 360, a digit times a station with no anchor — paints a
 *  colour the anchor never produced, so that stream is not fused with the rest. This reads every file that paints
 *  (fillStyle, strokeStyle, the movie canvas) or mints a stream hue, and lists each hue-named assignment whose value
 *  is built from seeds, digits or numbers without reading another hue or the anchor. Seeds, biases and shifts are
 *  indices and offsets, not hues; constant tables and arrow helpers are not mints. */
export function movieHuesOffTheAnchor(root: string = ROOT): MovieSite[] {
  const painters = walk(join(root, 'src'), (p) => p.endsWith('.ts') && /fillStyle|strokeStyle|movieCanvas|hueSeed/.test(readFileSync(p, 'utf8')))
  const files = [...new Set([...painters, ...movieFiles(root)])].sort()
  const found: MovieSite[] = []
  for (const file of files) {
    codeLines(readFileSync(file, 'utf8')).forEach((code, i) => {
      for (const m of code.matchAll(/(?:\b(?:const|let|var)\s+|(?:^|[{,])\s*)(\w*[hH]ue)\s*(?::|=)(?![=>])\s*([^,;]+)/g)) {
        const [, name, value] = m as unknown as [string, string, string]
        const before = code.slice(0, m.index)
        if ([`'`, '"', '`'].some((q) => before.split(q).length % 2 === 0)) continue // inside a string: prose, not code
        const v = value.trim()
        if (/^(?:number|string|boolean|readonly)\b/.test(v) || /^\(\s*\w+\s*:/.test(v)) continue // a type, or an arrow helper
        if (/[hH]ue|HUE|A432/.test(v.replace(/\w*[hH]ueSeed\b/g, 'seed'))) continue // derived from a hue or from the anchor (a hueSeed is an index, not a hue)
        if (!/[A-Za-z_$]/.test(v.replace(/\b\d+(?:\.\d+)?\b/g, ''))) continue // a constant: a table offset or modulus
        if (!/seed|frequency|digit|circuit|VORTEX|toUuid|\d/i.test(v)) continue
        found.push({ file: file.slice(root.length + 1), line: i + 1, shape: `${name} minted off the anchor`, text: v.slice(0, 100) })
      }
    })
  }
  return found
}

export function movieCannotFail(root: string = ROOT): MovieSite[] {
  const found: MovieSite[] = []
  for (const file of movieFiles(root)) {
    const lines = codeLines(readFileSync(file, 'utf8'))
    // a name compared with the very expression it was assigned — `const c = h / 2` … `c === h / 2`
    const assigned = new Map<string, string>()
    const flags: string[] = []
    lines.forEach((code, i) => {
      const at = { file: file.replace(`${root}/`, ''), line: i + 1 }
      for (const { shape, re } of SHAPES) {
        for (const m of code.matchAll(re)) found.push({ ...at, shape, text: m[0].trim().slice(0, 80) })
      }
      // -(-x) === x holds for every x
      for (const m of code.matchAll(/-\(\s*-\s*([A-Za-z_$][\w$]*)\s*\)\s*===\s*\1(?![\w$(.])/g)) {
        found.push({ ...at, shape: 'a double negation compared with its value', text: m[0].trim() })
      }
      for (const [name, expr] of assigned) {
        const re = new RegExp(`(?<![\\w$.])${escape(name)}\\s*===\\s*${escape(expr)}(?![\\w$(.])`)
        const m = code.match(re)
        if (m) found.push({ ...at, shape: 'a name compared with the expression it was assigned', text: m[0].trim().slice(0, 80) })
      }
      // a boolean constant is configuration until it is STATED AS A CLAIM — the value of a returned property
      for (const name of flags) {
        const m = code.match(new RegExp(`(?<![\\w$.])[A-Za-z_$][\\w$]*:\\s*[^,}]*(?<![\\w$.])${escape(name)}(?![\\w$(.:])`))
        if (m) found.push({ ...at, shape: 'a boolean constant stated as a claim', text: m[0].trim().slice(0, 80) })
      }
      const flag = code.match(/^\s*const\s+([A-Za-z_$][\w$]*)\s*=\s*(?:true|false)\s*$/)
      if (flag) flags.push(flag[1]!)
      const decl = code.match(/^\s*const\s+([A-Za-z_$][\w$]*)\s*=\s*([^=;][^;]*?)\s*;?\s*$/)
      if (decl && !/^(?:true|false|-?\d+)$/.test(decl[2]!)) assigned.set(decl[1]!, decl[2]!)
    })
  }
  return found
}

/**
 * A painter that spreads VORTEX_SEQUENCE into one tour draws a step from the orbit onto the axis. Whether the
 * sequence actually crosses is measured, not assumed: its consecutive entries are checked against the orbit and
 * the axis the fold computes, so a sequence that kept them apart would clear every site at once.
 */
export function movieOrbitJoinsTheAxis(root: string = ROOT): MovieSite[] {
  const { orbit, axis } = theVortexNeverTouchesTheAxisAndReflectionIsTheOnlyBridge()
  const inOrbit = new Set(orbit.map((d) => d % 9))
  const onAxis = new Set(axis.map((d) => d % 9))
  const seq = VORTEX_SEQUENCE.map((d) => d % 9)
  const crossings = seq.filter((d, i) => i > 0 && inOrbit.has(seq[i - 1]!) && onAxis.has(d)).length
  if (crossings === 0) return []
  const found: MovieSite[] = []
  // The classifier the painters read must itself mark every orbit→axis step as a seam — checked here, not trusted.
  const orbitDigits = new Set(orbit)
  const axisDigits = new Set(axis)
  for (const k of vortexStrokeKinds()) {
    if (orbitDigits.has(k.from) && axisDigits.has(k.to) && k.kind !== 'join') {
      found.push({ file: 'src/mountain/vortex/index.ts', line: 0, shape: 'vortexStrokeKinds leaves an orbit→axis step unmarked', text: `${k.from}→${k.to} is '${k.kind}'` })
    }
  }
  // A painter that spreads the sequence into a tour and never consults the classifier draws the seams as strokes.
  const painters = [...movieFiles(root), ...walk(join(root, 'src/quantum'), (p) => p.endsWith('index.ts'))]
  for (const file of painters) {
    const lines = codeLines(readFileSync(file, 'utf8'))
    lines.forEach((code, i) => {
      const m = code.match(/\[\s*\.\.\.VORTEX_SEQUENCE\b[^\]]*\]/)
      if (!m) return
      let a = i
      while (a > 0 && !/^(?:export\s+)?(?:async\s+)?function\s/.test(lines[a]!)) a--
      let b = i
      while (b < lines.length - 1 && lines[b] !== '}') b++
      if (lines.slice(a, b + 1).join('\n').includes('vortexStrokeKinds')) return
      found.push({ file: file.replace(`${root}/`, ''), line: i + 1, shape: `a tour stepping from the orbit onto the axis (${crossings} crossing(s) in the sequence), with no seam marked`, text: m[0] })
    })
  }
  return found
}

/** Read-only: every site, grouped, with nothing recorded — for looking before a floor is seeded or tightened. */
export function reportMovieSites(): void {
  const files = movieFiles()
  console.log(`movie: ${files.length} files — ${files.map((f) => f.replace(`${ROOT}/`, '')).join(' ')}`)
  const cannot = movieCannotFail()
  console.log(`cannot fail: ${cannot.length}`)
  for (const s of cannot) console.log(`  ${s.file}:${s.line}  ${s.shape}  ${s.text}`)
  const joins = movieOrbitJoinsTheAxis()
  console.log(`orbit joins the axis: ${joins.length}`)
  for (const s of joins) console.log(`  ${s.file}:${s.line}  ${s.text}  ${s.shape}`)
}

/**
 * THE ONE ANIMATION SDK, HELD. Every animation in src takes its numbers from ANIMATION_DESIGN and MOVIE_ANGLES
 * (src/quantum/wind/geometry), each design value is DEFINED in movie.lean where the kernel decides its law, and
 * double-torus.scss is what the browser binds them from. Five statements, one count of counterexamples:
 *   no painter carries a bare number outside {0, 1, 2}          (painters found by their canvas parameter, not listed)
 *   every design value equals its movie.lean definition, and each definition sits under a law
 *   every movie.lean theorem rests on no axiom, as the kernel recorded
 *   double-torus.scss is what animationScss() emits
 *   every kernel theorem passes through the movie in one cycle, and the angles are the theorem angles
 */
export function animationSdkFindings(root: string = ROOT): { findings: string[]; painters: number; values: number; laws: number; theorems: number } {
  const findings: string[] = []
  const ts = createRequire(join(root, 'package.json'))('typescript') as typeof import('typescript')
  // 1 — the painters
  const files = walk(join(root, 'src'), (p) => p.endsWith('index.ts')).filter((p) => readFileSync(p, 'utf8').includes('CanvasRenderingContext2D'))
  const fns = new Map<string, { file: string; sf: import('typescript').SourceFile; node: import('typescript').FunctionDeclaration }>()
  const painters = new Set<string>()
  for (const file of files) {
    const sf = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
    ts.forEachChild(sf, (n) => {
      if (!ts.isFunctionDeclaration(n) || !n.name || !n.body) return
      fns.set(n.name.text, { file, sf, node: n })
      if (n.parameters.some((p) => p.type?.getText() === 'CanvasRenderingContext2D')) painters.add(n.name.text)
    })
  }
  const scope = new Set(painters), queue = ['drawHeroMovieFrame', 'sharedHeroAt']
  for (const entry of queue) scope.add(entry)
  while (queue.length) {
    const f = fns.get(queue.shift()!)
    if (!f) continue
    const visit = (k: import('typescript').Node): void => {
      if (ts.isCallExpression(k) && ts.isIdentifier(k.expression) && fns.has(k.expression.text) && !scope.has(k.expression.text)) { scope.add(k.expression.text); queue.push(k.expression.text) }
      ts.forEachChild(k, visit)
    }
    visit(f.node.body!)
  }
  for (const name of scope) {
    const f = fns.get(name)
    if (!f) continue
    const visit = (k: import('typescript').Node): void => {
      if (ts.isNumericLiteral(k) && ![0, 1, 2].includes(Number(k.text))) findings.push(`${f.file.slice(root.length + 1)}:${f.sf.getLineAndCharacterOfPosition(k.getStart()).line + 1} ${name} — a bare ${k.text}; it belongs in ANIMATION_DESIGN and movie.lean`)
      ts.forEachChild(k, visit)
    }
    visit(f.node)
  }
  // 2 — the design values against the kernel's definitions
  const leanPath = join(root, 'src/pair/lean/proofs/movie.lean')
  const lean = existsSync(leanPath) ? readFileSync(leanPath, 'utf8') : ''
  if (!lean) findings.push('src/pair/lean/proofs/movie.lean: NOT MEASURED — absent; no design value is decided')
  const defs = new Map([...lean.matchAll(/^def (\w+) : Q := ⟨(true|false), (\d+), (\d+)⟩$/gm)].map((m) => [m[1]!, (m[2] === 'true' ? -1 : 1) * Number(m[3]) / Number(m[4])]))
  const listed = new Set([...lean.matchAll(/^def \w+ : List Q := \[(.*)\]$/gm)].flatMap((m) => m[1]!.split(',').map((s) => s.trim())))
  const laws = [...lean.matchAll(/^theorem (\w+) :/gm)].map((m) => m[1]!)
  let values = 0
  const named = new Set<string>()
  for (const [painter, entries] of Object.entries(ANIMATION_DESIGN as Record<string, Record<string, number>>)) {
    for (const [key, value] of Object.entries(entries)) {
      values += 1
      const id = `${painter}_${key}`
      named.add(id)
      const kernel = defs.get(id)
      if (kernel === undefined) { if (lean) findings.push(`${id}: a painter number movie.lean does not define`); continue }
      if (Math.abs(kernel - value) > 1e-12 * Math.max(1, Math.abs(value))) findings.push(`${id}: the painter draws ${value}, the kernel defines ${kernel}`)
      if (!listed.has(id)) findings.push(`${id}: defined but under no law`)
    }
  }
  for (const id of defs.keys()) if (!named.has(id)) findings.push(`${id}: movie.lean defines a number no painter reads`)
  // 3 — what the kernel recorded for the laws
  const axiomsPath = join(root, '.vitepress/data/lean-axioms.json')
  const recorded = existsSync(axiomsPath) ? (JSON.parse(readFileSync(axiomsPath, 'utf8')) as KernelTheoremRecord) : undefined
  const movieRecord = recorded?.['src/pair/lean/proofs/movie.lean']
  if (!movieRecord) findings.push('movie.lean: NOT MEASURED — the kernel recorded nothing for it (npm run lean-axioms)')
  else for (const law of laws) {
    const axioms = movieRecord[law]
    if (axioms === undefined) findings.push(`${law}: not recorded by the kernel`)
    else if (axioms.length) findings.push(`${law}: rests on ${axioms.join(', ')}`)
  }
  for (const req of ['double_torus_vortex_orbit_and_folds_decide_the_movie', 'movie_double_torus_projection_matches_the_double_torus_ring']) {
    if (!laws.includes(req)) findings.push(`movie.lean: missing required double-torus theorem ${req}`)
  }
  // 4 — the stylesheet the browser binds from
  const scssPath = join(root, 'packages/double-torus/double-torus.scss')
  if (!existsSync(scssPath)) findings.push('packages/double-torus/double-torus.scss: absent — the animations have no CSS SDK to bind from')
  else if (readFileSync(scssPath, 'utf8') !== animationScss()) findings.push('packages/double-torus/double-torus.scss: drifted from animationScss() — regenerate it (npm run gen dist)')
  // 5 — the theorems in the movie, and the angles
  if (recorded) {
    const carried = theMovieCarriesEveryKernelTheoremInOneCycle(recorded)
    for (const f of carried.facets) if (!f.on) findings.push(`facet off: ${f.facet}`)
    for (const m of carried.missing) findings.push(`${m}: never on screen in a cycle`)
  }
  for (const f of theMovieTurnsByTheAnglesTheTheoremsDecide().facets) if (!f.on) findings.push(`facet off: ${f.facet}`)
  return { findings, painters: scope.size, values, laws: laws.length, theorems: recorded ? Object.values(recorded).reduce((n, r) => n + Object.keys(r).length, 0) : 0 }
}

export function assertMovieMeasuresWhatItShows(): void {
  everyRatchet(() => {
    const sdk = animationSdkFindings()
    console.log(`animation SDK: ${sdk.painters} functions read, ${sdk.values} design values against movie.lean, ${sdk.laws} laws, ${sdk.theorems} kernel theorems in the movie`)
    console.log(decided('movie.animation-sdk', sdk.findings.length, { evidence: () => sdk.findings }))
    const cannot = movieCannotFail()
    const joins = movieOrbitJoinsTheAxis()
    const list = (xs: MovieSite[]) => () => xs.map((s) => `${s.file}:${s.line}  ${s.shape}  ${s.text}`)
    console.log(`movie: ${movieFiles().length} files read`)
    console.log(decided('movie.cannot-fail', cannot.length, { evidence: list(cannot) }))
    const byShape = new Map<string, number>()
    for (const s of cannot) byShape.set(s.shape, (byShape.get(s.shape) ?? 0) + 1)
    for (const [shape, n] of [...byShape].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(3)}  ${shape}`)
    console.log(decided('movie.orbit-joins-the-axis', joins.length, { evidence: list(joins) }))
    const offAnchor = movieHuesOffTheAnchor()
    console.log(decided('movie.hues-off-the-anchor', offAnchor.length, { evidence: list(offAnchor) }))
    const pixels = theMoviePixelsCarryTheEntanglementOfTheirSuperposition()
    for (const f of pixels.facets) console.log(`  ${f.on ? '✓' : '✗'} ${f.facet}`)
    const dark = pixels.facets.filter((f) => !f.on).map((f) => f.facet)
    console.log(decided('movie.pixels-ignore-entanglement', dark.length, { evidence: () => dark }))

    // THE THEOREM ANIMATIONS DRAW THEIR OWN PROOFS. A theorem with a witness is drawn from the data its proof computes,
    // and that data must still prove the claim; a theorem without one falls back to a title-keyword template (731
    // theorems shared 19). The count drawn from a template may only fall.
    const anim = proofAnimations()
    const failing = anim.specs.filter((spec) => spec.witness && !spec.witness.holds).map((spec) => spec.theorem)
    if (failing.length) throw new Error(`${failing.length} theorem witness(es) no longer hold: ${failing.join(' · ')}`)
    if (!anim.everyWitnessNamesARow) throw new Error('a theorem witness names no registry row — it would never be drawn')
    // and the witnesses derived from each proof's own numbers (scripts/verify/witnesses.ts; verify:witnesses keeps the file fresh)
    const derivedFile = join(ROOT, '.vitepress/data/proof-witnesses.json')
    const derived = new Set(Object.keys(JSON.parse(readFileSync(derivedFile, 'utf8')) as Record<string, unknown>))
    const templated = anim.drawnFromATemplate.filter((t) => !derived.has(t))
    console.log(`  theorem animations: ${anim.witnessed} drawn from their own witness + ${derived.size} derived from their proof's numbers, ${templated.length} from a template`)
    // 538 -> 539 ON 2026-09-21, AND THE EXTRA ONE IS AN IMPROVEMENT. The witness writer gained a third,
    // build-free derivation, and it found that "robotics decoded is a feedback control loop — fused: the
    // build reports stats in realtime" had a witness that was a reading of the LAST BUILD rather than of
    // src: its proof counts the gaps of slowBuildIsQuantumGapGate, whose list grows the moment a
    // docs-build timing receipt exists. Measured — all 184 derived, one `npm run docs:build` later one
    // did not, and that one refused a land. It is now left out, so its theorem draws from a template and
    // this count rises by exactly one.
    //
    // The floor is re-seeded rather than carried, on the precedent this repository already set twice in
    // scripts/verify/every-fold.ts: when the POPULATION a measure describes legitimately changes, a floor
    // pinned to the old population describes a set nobody can reproduce. A theorem whose subject IS
    // realtime build statistics cannot hold a frozen numeric witness, and pretending otherwise is what
    // the old 538 was recording.
    console.log(ratchet('movie.theorems-drawn-from-a-template', templated.length, { law: 'a theorem whose animation is drawn from a title keyword is not drawn from its proof, so the picture asserts what the proof was never asked', evidence: () => templated.map((t) => `no witness: ${t}`) }))
    // LEAN NAMES, NOT INTEGERS (owner, 2026-12-22: "integers are replaced by theorem references and each theorem
    // name is the axiom it represents"). A theorem is drawn from Lean only when its witness is the names of the
    // kernel theorems that decide it; an integer witness, hand-written or derived, is not a reference, so it counts
    // here with the templates. The count may only fall: each fall is a Lean theorem written and linked.
    const withoutLean = anim.specs.filter((spec) => spec.witness?.form !== 'lean').map((spec) => spec.theorem)
    console.log(`  theorem animations drawn from Lean names: ${anim.specs.length - withoutLean.length} of ${anim.specs.length}`)
    console.log(ratchet('movie.theorems-without-a-lean-name', withoutLean.length, { law: 'a theorem whose animation is not drawn from the Lean theorems that decide it carries no attestation, only integers or a template', evidence: () => withoutLean.map((t) => `no Lean name: ${t}`) }))
    for (const s of joins) console.log(`  ${s.file}:${s.line}  ${s.text}`)
  })
}
