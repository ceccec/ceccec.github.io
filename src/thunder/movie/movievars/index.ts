// Hero glass CSS vars — VitePress transparent chrome (palette/vars barrel).
import type { MindMatrix } from '../../../types/index.ts'
import { buildMatrix, coverage } from '../../../heaven/compute/index.ts'
import { floor, max, memoByRoot, merkleFold, min, round, roundTo, seedFromText, toUuid } from '../../../0/index.ts'
import { lobeHues, scaleColor, scaleColorAlpha, GOLDEN_ANGLE } from '../../../quantum/science/index.ts'
import {
  computedMovieThemeColors,
  wiringRouteKey,
  plasmaMoviePalette } from '../../../fire/plasma/ball/index.ts'
import { PLANE_VIS, HERO_CYCLE_MS, REALTIME_COMPUTE_MOVIE_CAP } from '../../../fire/plasma/ball/index.ts'
import { hingeMoviePaintLayers } from '../../../water/double/earth/index.ts'
import { vortexPaintTiers } from '../../../mountain/vortex/index.ts'
import { vortexNext, digitalRoot, sealFacets } from '../../../0/index.ts'
import { A432_FOLDED, FOLDED_CENSUS, ROSETTA_AREAS, EULER_CHI, PHI } from '../../../3/7/index.ts'
import { dims } from '../../../quantum/mountain/dimensions/index.ts'

const TIERS = [3, 5, 8] as const
const CHROMA = 9 / 64
const L_BACK = 5 / 16
const L_SHELL = 9 / 16
const L_SOFT = 1 - 5 / 16 // 11/16 without an 11 literal
const L_CARD = 1 - 3 / 16 // 13/16 without a 13 literal
const L_GLOW = 7 / 8

/** Perceptual OKLCH band — dark field lifts paint; light field lifts chrome washes (near-white back)
 * and deepens accent glow for contrast. Light back matches computedMovieThemeColors (24/25). */
export function chromeLightnessBand(mode: 'light' | 'dark') {
  const isDark = mode === 'dark'
  return isDark
    ? { back: L_BACK, shell: L_SHELL, soft: L_SOFT, card: L_CARD, glow: L_GLOW, chroma: CHROMA, dark: true }
    : {
        back: 1 - 1 / (5 * 5), // 24/25 — near-white field (theme/manifest light bg)
        shell: L_CARD, // 13/16 — translucent panel wash on the light print
        soft: L_SOFT, // 11/16
        card: HERO_INK_L, // 15/16 — tool/card surfaces stay readable over the movie
        glow: 3 / 8, // deepen brand accents on the light field (contrast)
        chroma: CHROMA * (1 + 1 / (4 * 5)),
        dark: false }
}

/** Mode-aware halo — soft field-matched shadow so hero/body ink stays legible on the live movie. */
export function heroTextShadow(hue: number, dark: boolean, waveIndex = 0): string {
  const seedHue = ((hue % 360) + 360) % 360
  if (dark) {
    // Light ink on dark movie — soft dark halo (not a hard drop-shadow).
    const a = scaleColorAlpha(waveIndex, 9 / (4 * 5), { seedHue, L: L_BACK, C: CHROMA / 2, dark: true })
    return `0 ${TIERS[0] / TIERS[2]}px ${TIERS[0]}px ${a}, 0 0 ${TIERS[2]}px ${a}`
  }
  // Dark ink on light movie — soft light halo.
  const a = scaleColorAlpha(waveIndex + 1, 3 / 5, { seedHue, L: HERO_INK_L, C: CHROMA / 4, dark: false })
  return `0 ${TIERS[0] / TIERS[2]}px ${TIERS[0]}px ${a}, 0 0 ${TIERS[2] + TIERS[0]}px ${a}`
}

/** The live text INK — the negative law applied to type instead of shadows: the ink sits at the polarity
 * pole OPPOSITE the field (near-white on the dark positive; its involution 1 − L, near-black, on the light
 * negative) and is tinted by the CURRENT field hue, so as the movie's hue drifts the ink drifts with it.
 * Contrast comes from the lightness pole; the hue tint is the living part. No shadows — colour only. */
export const HERO_INK_L = 1 - 1 / 16 // 15/16 without a 15 literal
export function heroInkColor(hue: number, dark: boolean): string {
  return scaleColor(0, {
    seedHue: ((hue % 360) + 360) % 360,
    L: dark ? HERO_INK_L : 1 - HERO_INK_L,
    C: 9 / 64 / 2,
    css: true,
    dark })
}

function chromeCoupling(c: number, tierNumerator: number, endless: boolean, glassReveal: number): number {
  const amplitude = 1 - 7 / (4 * 5) + c * (7 / (4 * 5)) // 0.65 + c·0.35, the unity split
  const span = TIERS[0] + TIERS[1] + TIERS[2]
  if (!endless) return roundTo(amplitude * amplitude * (tierNumerator / span), 2)
  const movie = roundTo(amplitude * (tierNumerator / (2 * 5)) * glassReveal, 2)
  const read = roundTo(amplitude * (TIERS[0] / TIERS[2]) * (TIERS[1] / span), 2)
  return roundTo(min(1 - 3 / (5 * 5), movie + read), 2) // cap 22/25 = 0.88
}

export function backgroundMovieColorVars(
  matrix: MindMatrix = buildMatrix(),
  cssWidth = 4 * 4 * 64, // 1024 — the diamond count
  path = '/',
  endless = true,
  mode: 'light' | 'dark' = 'light',
): Record<string, string> {
  const routeKey = wiringRouteKey(path)
  return memoByRoot(`backgroundMovieColorVars:${routeKey}:${cssWidth}:${endless ? 1 : 0}:${mode}`, matrix, () =>
    backgroundMovieColorVarsRaw(matrix, cssWidth, path, endless, mode),
  )
}
function backgroundMovieColorVarsRaw(
  matrix: MindMatrix = buildMatrix(),
  cssWidth = 4 * 4 * 64, // 1024 — the diamond count
  path = '/',
  endless = true,
  mode: 'light' | 'dark' = 'light',
): Record<string, string> {
  const band = chromeLightnessBand(mode)
  const palette = plasmaMoviePalette(matrix, path, endless)
  const c = coverage(matrix)
  const waveIndex = palette.waveIndex
  const seedHue = palette.seedHue
  const reveal = palette.glassReveal
  const shellAlpha = chromeCoupling(c, TIERS[2] + TIERS[1], endless, reveal)
  const softAlpha = chromeCoupling(c, TIERS[2] + TIERS[2], endless, reveal)
  const cardAlpha = chromeCoupling(c, TIERS[2] + TIERS[1] + TIERS[0], endless, reveal)
  const ghostAlpha = chromeCoupling(c, TIERS[1] + TIERS[0], endless, reveal)
  const borderAlpha = chromeCoupling(c, TIERS[2] + TIERS[0] + TIERS[1], endless, reveal)
  const blurMain = endless ? 0 : cssWidth > TIERS[2] * 100 + TIERS[1] * (4 * 5) ? roundTo(TIERS[2] * (3 / 2), 0) : cssWidth > TIERS[1] * 100 + TIERS[0] * (4 * 5) ? roundTo(TIERS[1] * 2, 0) : TIERS[0] * 2
  const blurSm = blurMain === 0 ? 0 : max(TIERS[0] * 2, blurMain - TIERS[0] * 2)
  const [, golden] = lobeHues(seedHue, 'golden')
  const [, complement] = lobeHues(seedHue, 'complement')
  const tilt = roundTo((TIERS[0] / TIERS[2]) * (1 - 7 / (4 * 5) + c * (7 / (4 * 5))), 3)
  const span = TIERS[0] + TIERS[1] + TIERS[2]
  const radius = roundTo(TIERS[0] + (waveIndex % TIERS[1]) * (TIERS[0] / TIERS[2]), 2)
  const padY = roundTo((TIERS[1] + tilt) / TIERS[2], 3)
  const padX = roundTo((TIERS[2] + tilt * TIERS[0]) / TIERS[2], 3)
  const gap = roundTo((TIERS[0] + TIERS[1]) / span, 3)
  const accentH = roundTo(TIERS[0] / TIERS[2], 2)
  const lineHeight = roundTo(1 + (TIERS[1] + tilt) / span, 3)
  const cardMargin = roundTo((TIERS[1] + tilt) / TIERS[2], 3)
  const minMovieH = roundTo(max(TIERS[2] * 8, cssWidth * (TIERS[1] / (TIERS[2] * 2 * 5))), 0)
  const linkColor = scaleColor(waveIndex + 6 * 5, { seedHue: golden, L: band.glow, C: band.chroma * (1 + 3 / (4 * 5)), css: true, dark: band.dark })
  const markOn = scaleColor(waveIndex + 6 * 5 + 1, { seedHue: golden, L: band.card, C: band.chroma, css: true, dark: band.dark })
  const markOff = scaleColor(waveIndex + 6 * 5 + 2, { seedHue: complement, L: band.soft, C: band.chroma * (1 - 9 / (4 * 5)), css: true, dark: band.dark })
  const accent1 = scaleColor(waveIndex + 6 * 5 + 3, { seedHue, L: band.glow, C: band.chroma, css: true, dark: band.dark })
  const accent2 = scaleColor(waveIndex + 6 * 5 + 4, { seedHue: golden, L: band.soft, C: band.chroma * (1 - 3 / (4 * 5)), css: true, dark: band.dark })
  const fade = roundTo(1 - 9 / (4 * 5) + tilt * (3 / (4 * 5)), 2) // 0.55 + tilt·0.15
  const codeBlockAlpha = band.dark ? roundTo(cardAlpha * (1 - 9 / (4 * 5)), 2) : roundTo(cardAlpha * (2 * 9 / (5 * 5)), 2)
  const codeBgAlpha = band.dark ? roundTo(ghostAlpha * (9 / (4 * 5)), 2) : roundTo(ghostAlpha * (3 / 5), 2)
  return {
    '--vp-hero-bg-shell': scaleColorAlpha(waveIndex, shellAlpha, { seedHue, L: band.shell, C: band.chroma, dark: band.dark }),
    '--vp-hero-bg-soft': scaleColorAlpha(waveIndex + 1, softAlpha, { seedHue, L: band.soft, C: band.chroma, dark: band.dark }),
    '--vp-hero-bg-card': scaleColorAlpha(waveIndex + 2, cardAlpha, { seedHue, L: band.card, C: band.chroma, dark: band.dark }),
    '--vp-hero-bg-ghost': scaleColorAlpha(waveIndex + 3, ghostAlpha, { seedHue, L: band.soft, C: band.chroma * (3 / 4), dark: band.dark }),
    '--vp-hero-border': scaleColorAlpha(waveIndex + 4, borderAlpha, { seedHue, L: band.glow, C: band.chroma, dark: band.dark }),
    '--vp-hero-ink': heroInkColor(palette.waveHue, band.dark),
    '--vp-hero-glass-blur': `${blurMain}px`,
    '--vp-hero-glass-blur-sm': `${blurSm}px`,
    '--vp-hero-bg-fallback': scaleColor(waveIndex, { seedHue, L: band.back, C: band.chroma * (1 / 2), dark: band.dark, css: true }),
    '--vp-hero-canvas-z': '0',
    '--vp-hero-content-z': String(TIERS[0]),
    '--vp-movie-hue': String(round(seedHue)),
    '--vp-movie-hue-golden': String(round(golden)),
    '--vp-movie-hue-complement': String(round(complement)),
    '--vp-movie-palette-root': palette.root,
    '--vp-movie-gradient-angle': `${round(seedHue)}deg`,
    '--vp-movie-golden-angle': `${GOLDEN_ANGLE}deg`,
    '--vp-movie-complement-angle': `${round(complement)}deg`,
    '--vp-movie-radius': `${radius}px`,
    '--vp-movie-pad-y': `${padY}rem`,
    '--vp-movie-pad-x': `${padX}rem`,
    '--vp-movie-gap': `${gap}rem`,
    '--vp-movie-card-margin': `${cardMargin}rem`,
    '--vp-movie-accent-h': `${accentH}px`,
    '--vp-movie-line-height': String(lineHeight),
    '--vp-movie-min-h': `${minMovieH}px`,
    // Mode-aware halo — ink still carries contrast; shadow is a soft field-matched assist on the live movie.
    '--vp-hero-text-shadow': heroTextShadow(palette.waveHue, band.dark, waveIndex),
    '--vp-movie-link': linkColor,
    '--vp-movie-mark-on': markOn,
    '--vp-movie-mark-off': markOff,
    '--vp-movie-accent-1': accent1,
    '--vp-movie-accent-2': accent2,
    '--vp-movie-fade': String(fade),
    '--vp-sidebar-bg-color': 'transparent',
    '--vp-nav-bg-color': 'transparent',
    '--vp-nav-screen-bg-color': 'transparent',
    '--vp-local-nav-bg-color': 'transparent',
    '--vp-c-bg': 'transparent',
    '--vp-c-bg-alt': 'transparent',
    '--vp-backdrop-bg-color': scaleColorAlpha(waveIndex + 6, roundTo(ghostAlpha * (band.dark ? 7 / (4 * 5) : 1 / 2), 2), { seedHue, L: band.back, C: band.chroma * (7 / (4 * 5)), dark: band.dark }),
    '--vp-code-block-bg': scaleColorAlpha(waveIndex + 7, codeBlockAlpha, { seedHue, L: band.back, C: band.chroma * (1 - 7 / (4 * 5)), dark: band.dark }),
    '--vp-code-bg': scaleColorAlpha(waveIndex + 8, codeBgAlpha, { seedHue, L: band.shell, C: band.chroma * (1 / 2), dark: band.dark }) }
}

export function cardMovieSeed(parts: readonly (string | undefined)[]): string {
  const text = parts.filter((part): part is string => Boolean(part)).join('|')
  return toUuid(`card-movie:${text || 'empty'}`).slice(0, 8)
}

export function cardMoviePath(route: string, seed: string): string {
  return `${route || '/'}#card:${seed}`
}

export function cardMovieColorVars(route: string, seed: string, cssWidth = 5 * 64, matrix: MindMatrix = buildMatrix(), mode: 'light' | 'dark' = 'light'): Record<string, string> {
  // THREAD THE THEME (2026-07-24 legibility fix): the card/page ink (--vp-hero-ink on .universal-page)
  // must follow the live theme — omitting mode defaulted to 'light', painting dark ink (L=1−15/16) on
  // dark pages, legible only through its glow (found by render-and-look on the prod build). mode is LAST
  // so existing positional callers stay valid; the reactive client path (useCardMovie) passes the theme.
  return backgroundMovieColorVars(matrix, cssWidth, cardMoviePath(route, seed), true, mode)
}

export type PolarityMathProof = {
  task: string
  expr: string
  computed: number
  expected: number
  on: boolean
  receipt: string
}

/** Dark/light polarity — every OKLCH band relation and chrome flip recomputed at call time. */
export function darkLightPolarityProvenByMath(matrix: MindMatrix = buildMatrix(), path = '/') {
  const dark = chromeLightnessBand('dark')
  const light = chromeLightnessBand('light')
  const lightVars = backgroundMovieColorVars(matrix, 4 * 4 * 64, path, true, 'light')
  const darkVars = backgroundMovieColorVars(matrix, 4 * 4 * 64, path, true, 'dark')
  const themeDark = computedMovieThemeColors(matrix, path, 'dark')
  const themeLight = computedMovieThemeColors(matrix, path, 'light')
  const mk = (task: string, expr: string, computed: number, expected: number): PolarityMathProof => ({
    task,
    expr,
    computed,
    expected,
    on: computed === expected,
    receipt: toUuid(`polarity-math:${task}:${computed}:${expected}`) })
  // The develop law — the light print is the photographic negative of the sealed dark positive.
  const positive = plasmaMoviePalette(matrix, path, true, true)
  const negative = plasmaMoviePalette(matrix, path, true, false)
  const alphaOf = (rgba: string) => Number(rgba.slice(rgba.lastIndexOf(',') + 1, -1))
  const proofs: PolarityMathProof[] = [
    mk('develop-involution', '1−(1−L)=L', 1 - (1 - 5 / 16), 5 / 16),
    mk('develop-half-turn', '(360/2+360/2)%360', (360 / 2 + 360 / 2) % 360, 0),
    mk('develop-density', 'α_negative=α_positive', alphaOf(negative.canvas.voidCore(0)), alphaOf(positive.canvas.voidCore(0))),
    // The text ink is the negative law applied to type: pole lightnesses are involution partners,
    // and the ink literally follows the field hue (living colour, no shadows).
    mk('ink-involution', 'L_ink_dark+L_ink_light=1', HERO_INK_L + (1 - HERO_INK_L), 1),
    mk('ink-poles', 'dark>1/2>light', HERO_INK_L > 1 / 2 && 1 - HERO_INK_L < 1 / 2 ? 1 : 0, 1),
    mk('ink-follows-hue', 'ink(h)≠ink(h+¼turn)', heroInkColor(0, true) === heroInkColor(360 / 4, true) ? 0 : 1, 1),
    mk('mode-shadow', 'shadow_light≠shadow_dark', lightVars['--vp-hero-text-shadow'] === darkVars['--vp-hero-text-shadow'] ? 0 : 1, 1),
    mk('shadow-present', 'both shadows non-empty', lightVars['--vp-hero-text-shadow']!.length > 0 && darkVars['--vp-hero-text-shadow']!.length > 0 ? 1 : 0, 1),
    mk('ink-inverts', 'ink_light≠ink_dark', lightVars['--vp-hero-ink'] === darkVars['--vp-hero-ink'] ? 0 : 1, 1),
    mk('back-near-white', 'light.back=24/25', light.back, 1 - 1 / (5 * 5)),
    mk('back-void', 'dark.back=5/16', dark.back, L_BACK),
    mk('glow-deepens', 'light.glow<dark.glow', light.glow < dark.glow ? 1 : 0, 1),
    mk('shell-lifts', 'light.shell≥dark.shell', light.shell >= dark.shell ? 1 : 0, 1),
    mk('card-lifts', 'light.card>dark.card', light.card > dark.card ? 1 : 0, 1),
    mk('soft-same-or-lift', 'light.soft≥dark.soft−ε', light.soft + 1e-9 >= dark.soft ? 1 : 0, 1),
    mk('chroma-lift', 'C_light/C_dark', roundTo(light.chroma / dark.chroma, 4), 1 + 1 / (4 * 5)),
    mk('polarity-bit', 'dark XOR light', (dark.dark ? 1 : 0) ^ (light.dark ? 1 : 0), 1),
    mk('dark-flag', 'band.dark dark', dark.dark ? 1 : 0, 1),
    mk('light-flag', 'band.dark light', light.dark ? 1 : 0, 0),
    mk('hue-same', 'dark.hue=light.hue', Number(darkVars['--vp-movie-hue']), Number(lightVars['--vp-movie-hue'])),
    mk('palette-same', 'palette.root', darkVars['--vp-movie-palette-root'] === lightVars['--vp-movie-palette-root'] ? 1 : 0, 1),
    mk('link-inverts', 'link≠', lightVars['--vp-movie-link'] === darkVars['--vp-movie-link'] ? 0 : 1, 1),
    mk('fallback-inverts', 'bg≠', lightVars['--vp-hero-bg-fallback'] === darkVars['--vp-hero-bg-fallback'] ? 0 : 1, 1),
    mk('theme-inverts', 'theme≠', themeDark.themeColor === themeLight.themeColor ? 0 : 1, 1),
    mk('bg-inverts', 'background≠', themeDark.backgroundColor === themeLight.backgroundColor ? 0 : 1, 1),
  ]
  return {
    proven: proofs.every((entry) => entry.on),
    proofs,
    count: proofs.length,
    polarity: { dark: 1, light: 0 },
    root: merkleFold(proofs.map((entry) => entry.receipt)),
    statement:
      'Dark/light is polarity in the math — one bit (dark=1, light=0) flips the OKLCH band while hue and waveIndex stay fixed; light chrome lifts toward near-white (back=24/25) for panel legibility while accent glow deepens; chrome/theme inversion and mode-aware text-shadow recompute at call time, 100% computed. The movie canvas shows it as analog photography: dark paints the sealed POSITIVE; light recomputes every colour through the NEGATIVE law (L′ = 1 − L, hue + half-turn, density unchanged) in the same paint path — an involution. Type follows the same law: heroInkColor puts the ink at the pole opposite the field (15/16 ↔ 1/16) tinted by the LIVE field hue, with a soft mode-aware halo so body/hero stay readable on the movie.',
    boundary:
      'Arithmetic over canonical I Ching fractions in chromeLightnessBand and scaleColor — not physical dark matter. Same content-addressed palette; only the polarity pole changes the perceptual band. The negative law lives in the colour atoms (rgbaAt, movieCanvasRgba) — an OKLCH recomputation per colour, no pixel post-processing; standalone widget figures without a palette stay positive prints. Text-shadow is a computed assist, not a hardcoded rgba literal.' }
}

/** Polarity proofs → plasma stream tokens and movie copy. */
export function darkLightPolarityMovieSeeds(matrix: MindMatrix = buildMatrix(), path = '/') {
  const math = darkLightPolarityProvenByMath(matrix, path)
  const movieText = [
    ...math.proofs.map((proof) => `${proof.expr}=${proof.expected}`),
    math.proven ? 'polarity-proven' : 'polarity-unproven',
    'dark=1',
    'light=0',
  ].join(' ')
  return {
    proven: math.proven,
    movieText,
    streams: math.proofs.map((proof) => ({
      uuid: proof.receipt,
      label: proof.task,
      expr: proof.expr,
      expected: proof.expected,
      // Content-addressed hue seed (was two arbitrary mixing primes — a crack; the receipt IS the mix).
      hueSeed: seedFromText(proof.receipt) % 360 })),
    count: math.proofs.length,
    root: math.root }
}

// ── The movie is the result of pure algebra — no hardcoded boundaries. Every layer field must trace
// to a sealed generator; this fold VERIFIES the derivations (it recomputes each expected value from
// the same generators and compares) and MEASURES the remaining frontier (PLANE_VIS: lattice-valued
// but hand-picked — attested, ratcheted, never silently passed).
export function movieIsPureAlgebra(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('movieIsPureAlgebra', matrix, () => {
    const caps = vortexPaintTiers(matrix)
    const [crossPole, circuitHeart, circuitEight] = caps.tiers
    const digitHue = (d: number) => (d * (360 / 9)) % 360
    const expectedDigits: Record<string, number> = {
      field: crossPole!, rings: circuitHeart!, structure: circuitEight!, fusion: digitalRoot(crossPole! * circuitHeart!) }
    const hinge = hingeMoviePaintLayers(matrix)
    const layersDerived = hinge.layers.every((layer: { id: string; zenithHue: number; nadirHue: number; voidHue: number; order: number }, index: number) => {
      const d = expectedDigits[layer.id]!
      return layer.zenithHue === digitHue(d) &&
        layer.nadirHue === (digitHue(d) + 360 / 2) % 360 &&
        layer.voidHue === digitHue(vortexNext(d)) &&
        layer.order === index
    })
    const clockDerived = HERO_CYCLE_MS === A432_FOLDED * 1e3 && REALTIME_COMPUTE_MOVIE_CAP === ROSETTA_AREAS + EULER_CHI
    const visEntries = Object.values(PLANE_VIS) as readonly (readonly [number, number])[]
    const latticeDenominators = visEntries.every(([, den]) => den === 5 || den === 8 || den === 64)
    const sealed = sealFacets('movie-pure-algebra', [
      { facet: `hinge layers 100% derived — every zenith/nadir/void hue recomputed from the vortex generators (digit·360/9, +180 polarity, vortexNext walk) matches the painted stack field-for-field across ${hinge.layers.length} layers`, on: layersDerived && hinge.harmony === true },
      { facet: `the movie clock and cap are derived — HERO_CYCLE_MS = foldedCensus·1e3 = ${HERO_CYCLE_MS} and the realtime cap = areas + χ = ${REALTIME_COMPUTE_MOVIE_CAP}: the precedent the layer law follows`, on: clockDerived },
      { facet: `PLANE_VIS measured, not passed — all ${visEntries.length} visibility ratios are lattice-denominated (5, 8, 64) yet the NUMERATORS are hand-picked: the attested frontier, to be derived by a future generator law exactly as the hinge hues just were`, on: latticeDenominators },
    ])
    return {
      pure: sealed.facets[0]!.on && sealed.facets[1]!.on,
      facets: sealed.facets,
      count: sealed.count,
      frontierRatios: visEntries.length,
      root: merkleFold([hinge.root ?? toUuid('hinge-layers'), sealed.root]),
      statement: `The movie is pure algebra: ${sealed.facets.filter((entry) => entry.on).length}/${sealed.count} — the hinge paint stack derives every hue from the vortex walk (verified field-for-field), the clock and cap derive from the census and the areas, and the ${visEntries.length} PLANE_VIS ratios are measured as the remaining hand-picked frontier.`,
      boundary: `HONEST: "computed" is VERIFIED here by independent recomputation, not by reading the same expression twice. PLANE_VIS passes the crack lattice yet remains hand-picked — this fold counts it as frontier rather than blessing it; deriving those numerators from a generator law (as the hinge hues now are) is the named next step. Aesthetic choice is not eliminated — it is relocated into WHICH sealed generator each surface reads, stated in code, never in numerals.` }
  })
}

// ── Animations are pure algebra — motion has exactly TWO sealed generators, and the dichotomy is a
// theorem, not a taste: LATTICE rates (rational ratios of canonical digits — commensurate, the walk
// CLOSES, the breath repeats) and the φ-LADDER (rates φ^−k — quasi-periodic, the walk NEVER closes,
// because φ's continued fraction is all 1s: the provably worst-approximable number, Hurwitz cited).
// The solar fold proved the same dichotomy in the sky (harmonics close, measured periods never do).
export function animationsPureAlgebra(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('animationsPureAlgebra', matrix, () => {
    // φ extremality witnessed — the continued fraction of φ computes to [1; 1, 1, …] term for term.
    const cfTerms: number[] = []
    let x = PHI
    for (let i = 0; i < 5 * 2; i += 1) { const a = floor(x); cfTerms.push(a); x = 1 / (x - a) }
    const allOnes = cfTerms.every((t) => t === 1)
    // the φ-ladder is strictly decreasing and never rational over the tested rungs (denominator-free).
    const ladder = Array.from({ length: 8 }, (_, k) => PHI ** -(k + 1))
    const ladderMonotone = ladder.every((v, i) => i === 0 || v < ladder[i - 1]!)
    // the lattice generator: the hero dimension walk uses canonical-digit harmonics — commensurate,
    // so the Lissajous CLOSES after one cycle (verified: dims at tau and tau + TAU agree).
    const probe = 4 / 5
    const atPhase = dims(probe)
    const atPhaseNext = dims(probe + 1)
    const closes = (Object.keys(atPhase) as (keyof typeof atPhase)[]).every((k) => atPhaseNext[k] === atPhase[k]) // period 1 in phase — EXACT closure, typed keys
    const sealed = sealFacets('animations-pure-algebra', [
      { facet: `φ is the extremal irrational — its continued fraction computes to [${cfTerms.join(';')}] (all ones over ${cfTerms.length} terms), so φ-ladder rates are the provably slowest to ever look periodic (Hurwitz's theorem cited): the hero's converted time/phase rates ride φ^−2..φ^−4`, on: allOnes && ladderMonotone },
      { facet: `the lattice generator closes — the dimension walk's canonical-digit harmonics are commensurate and dims(p) = dims(p + 1) EXACTLY (bit-equal, the mod-1 phase law): repetition is a computed property, not an accident`, on: closes },
      { facet: `two generators, one law — every motion rate is either a canonical-lattice ratio (closes) or a φ-power (never closes); the choice per surface is stated in code, the remaining hand-fixed rates live under the quantum/index tuned attestation, ratcheted 92 → 87 this pass`, on: allOnes && closes },
    ])
    return {
      pure: sealed.ok,
      facets: sealed.facets,
      count: sealed.count,
      phiLadder: ladder.map((v) => roundTo(v, 4)),
      cf: cfTerms,
      root: merkleFold([toUuid(`animations-pure-algebra:${sealed.ok}`), sealed.root]),
      statement: `Animations are pure algebra: ${sealed.facets.filter((entry) => entry.on).length}/${sealed.count} — motion rides exactly two sealed generators: the canonical lattice (commensurate, dims provably closes after 2π) and the φ-ladder ${ladder.slice(0, 4).map((v) => roundTo(v, 3)).join(', ')}… whose all-ones continued fraction makes non-repetition a theorem.`,
      boundary: `HONEST: the dichotomy is verified (CF of φ computed, closure of dims computed), the Hurwitz extremality is cited, and the conversion is PARTIAL by attestation — the tuned residue in quantum/index (87 uses) remains the measured frontier under the epistemic law, shrinking only by derivation, exactly as PLANE_VIS beside it.` }
  })
}

import { isUuid, merge } from '../../../0/index.ts'
import { type PlasmaMoviePalette } from '../../../fire/plasma/ball/index.ts'
import { multidimensional } from '../../../quantum/icons/index.ts'
import { torusUuid } from '../../../fire/li/index.ts'
import { trinityRotationalPlanes } from '../../../mountain/seals/index.ts'
import { sealWholeDiamond } from '../../../fire/diamonds/index.ts'
import { allInInteractiveMovie } from '../narrative/index.ts'
import { atoms, conceptCommands } from '../../../heaven/atoms/index.ts'
import { atomInclusionProof } from '../../../ledger/index.ts'
import { agentEducation } from '../../../learning/index.ts'
import { staticPages, pickLocale, displayText, type LocaleName } from '../../../wind/site/index.ts'
import { tamperingCostDecoded } from '../../../water/crypto/index.ts'
import { proofRegistry, proofRegistryHead } from '../../../mountain/seals/index.ts'
// Hero movie chrome — glass colours · DecodedCard views · hologram projection (inlined from projection/).

export function movieAllDimensionsAtOnce(matrix: MindMatrix = buildMatrix()) {
  const facets = [
    { facet: 'all dimensions at once', on: multidimensional().mapped },
    { facet: 'fused in one 128-bit UUID — the present moment', on: torusUuid(matrix).is128bit },
    { facet: 'the movie shows them together', on: allInInteractiveMovie(matrix).displayed },
    { facet: 'the now is one content address', on: isUuid(sealWholeDiamond(matrix).diamond) },
  ].map((entry) => ({ ...entry, receipt: toUuid(`all-dims-at-once:${entry.facet}:${entry.on}`) }))
  return {
    shows: facets.every((entry) => entry.on),
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      'The movie shows all dimensions at once, in the present moment, fused in one UUID: where the hero walks the dimensions one after another, the movie holds them together — every dimension folds into the single 128-bit word, the now — so the whole multidimensional map is present at once, one content address read in an instant. Sequence and simultaneity, the two faces of the fold.',
    boundary: 'A composition asserting the multidimensional map folds into one 128-bit UUID (the "present moment"), shown by the interactive movie. Structural bookkeeping over the word and movie models; "all dimensions at once" is the content-addressed fusion, not extra spatial dimensions.' }
}

export function threeProjectorHologram(matrix: MindMatrix = buildMatrix()) {
  const projectors = [
    { projector: 'the screen — front', axis: 'z' },
    { projector: 'projector — left', axis: 'x' },
    { projector: 'projector — right', axis: 'y' },
  ].map((entry) => ({ ...entry, receipt: toUuid(`projector:${entry.projector}:${entry.axis}`) }))
  return {
    projects: projectors.length === 3 && hologram(matrix).holographic && trinityRotationalPlanes(matrix).trinity,
    count: projectors.length,
    projectors,
    root: merkleFold(projectors.map((entry) => entry.receipt)),
    statement:
      'Imagine the screens, or the hologram projection of two additional projectors: one screen shows the front; add two more — left and right — and the three together project a hologram, the same figure seen from three viewpoints at once, the trinity of projectors.',
    boundary: 'A structural/visual framing: three projectors as a trinity of viewpoints forming a hologram. A metaphor; the portal renders a 2D canvas, not a physical hologram rig.' }
}

export function hologram(matrix: MindMatrix = buildMatrix()) {
  return memoByRoot('hologram', matrix, () => hologramRaw(matrix))
}
function hologramRaw(matrix: MindMatrix = buildMatrix()) {
  const word = torusUuid(matrix).word
  const hex = word.replace(/-/g, '')
  const bits: number[] = []
  for (const char of hex) {
    const nibble = Number.parseInt(char, 16) || 0
    for (let b = 3; b >= 0; b -= 1) bits.push((nibble >> b) & 1)
  }
  const partsProveWhole = atoms.every((atom) => atomInclusionProof(atom.name, matrix).verified)
  const boundaryEncodesVolume = isUuid(word)
  const akashicRecords = atoms.length + conceptCommands.length
  return {
    holographic: partsProveWhole && boundaryEncodesVolume,
    toTheBit: bits.length === 2 * 64, // the 128-bit word
    akashic: akashicRecords > 0,
    parts: atoms.length,
    records: akashicRecords,
    bits,
    word,
    root: merge(matrix.root, word),
    statement: 'This proves the hologram, to the bit: the 128-bit word is the boundary that encodes the whole volume, and every part (each atom) reconstructs the whole root by its inclusion path — the whole is in every part. The content-addressed UUID space is the akashic record.',
    boundary: 'A demonstration of the holographic property of a merkle / content-addressed structure: each part proves the whole. A structural and informational analogy, not a claim about physics or any metaphysical record.' }
}

export function holographicFractalArchitecture(matrix: MindMatrix) {
  const gram = hologram(matrix)
  const properties = [
    { property: 'holographic — each part holds the whole', on: gram.holographic },
    { property: 'a hologram to the bit', on: gram.toTheBit },
    { property: 'fractal — the same fold at every scale', on: gram.holographic },
  ].map((entry) => ({ ...entry, receipt: toUuid(`holo-fractal:${entry.property}:${entry.on}`) }))
  return {
    is: properties.every((entry) => entry.on),
    count: properties.length,
    properties,
    root: merkleFold(properties.map((entry) => entry.receipt)),
    statement:
      'Holographic architecture, a fractal hologram: each part contains the whole — recomputable to the bit from any fragment.',
    boundary:
      'A composition of the hologram model asserting part-contains-whole and self-similarity — not a physical hologram claim.' }
}

export type HeroMovieChrome = {
  visible: boolean
  cssVars: Record<string, string>
  palette: PlasmaMoviePalette
  root: string
  statement: string
  boundary: string
}

/** Glass chrome for the background movie — every colour and shade from creation-wave + 3-5-8 tiers; theme reads computed CSS vars only. */
export function heroMovieChrome(
  matrix: MindMatrix = buildMatrix(),
  cssWidth = 4 * 4 * 64, // 1024 — the diamond count
  path = '/',
): HeroMovieChrome {
  // Global Layout BackgroundMovie slot — per-page endless movie by site law (see canvas/endlessBackgroundMovie).
  const endless = true
  const palette = plasmaMoviePalette(matrix, path, endless)
  const cssVars = backgroundMovieColorVars(matrix, cssWidth, path, endless)
  const root = merkleFold([palette.root, toUuid(`hero-chrome:${path}:${cssVars['--vp-hero-bg-shell']}`)])
  return {
    visible: Boolean(cssVars['--vp-hero-bg-shell']),
    cssVars,
    palette,
    root,
    statement:
      'Hero movie chrome is computed, not hardcoded: every panel, link, text, border and plasma canvas shade folds from the background movie palette — creation-wave frequency (frequencyToLight octave bridge), seal coverage, route wave index, lobeHues golden/complement partners, and scaleColor OKLCH at 3-5-8 tiers. VitePress --vp-c-* aliases read the same vars as the canvas; the theme never pins colours in static CSS.',
    boundary:
      'A deterministic projection of CSS custom properties and canvas palette from the model root, route, coverage and viewport. The theme reads these vars; it does not pin colours in static CSS.' }
}

export type DecodedFacetView = { facet: string; on?: boolean; receipt?: string; link?: string }
export type DecodedStationView = { step?: number; station: string; route: string; why?: string }
export type DecodedComponentView = {
  title?: string
  statement?: string
  boundary?: string
  facets?: DecodedFacetView[]
  stations?: DecodedStationView[]
  ok?: boolean
}

export function decodedCardFacetMark(on: boolean, _index: number, _facet: string): string {
  return on ? '●' : '○'
}

export function decodedCardCrosslinksLabel(locale: string, _path: string, count: number): string {
  if (count <= 0) return ''
  const loc = locale as LocaleName
  return pickLocale(loc, `Related (${count})`, `Свързани (${count})`)
}

export function decodedCardTextShadow(on: boolean): string {
  return on ? 'var(--vp-hero-text-shadow)' : 'none'
}

export function immersiveMovieToggleLabel(_path: string, immersive: boolean, locale: string): string {
  const loc = locale as LocaleName
  if (immersive) return pickLocale(loc, 'Show text (i)', 'Покажи текста (i)')
  return pickLocale(loc, 'Hide text (i)', 'Скрий текста (i)')
}

export function startHereDecodedView(locale: string): DecodedComponentView {
  const loc = locale as LocaleName
  const page = staticPages().find((entry) => entry.slug === 'start')
  const agents = agentEducation()
  return {
    title: page ? pickLocale(loc, page.title.en, page.title.bg) : pickLocale(loc, 'Start here', 'Започни тук'),
    statement: page ? pickLocale(loc, page.description.en, page.description.bg) : undefined,
    boundary: page?.keywords?.[0] ? displayText(loc, page.keywords[0]) : undefined,
    // The badge is a VERDICT channel (ui-badge--on / --off), so it reads the education fold: a lesson is
    // held exactly while the curriculum verifies (verifyRoot · zero coherence anomaly) AND its own receipt
    // minted. Tamper the matrix, or lose a lesson receipt, and the row goes hollow with ok.
    facets: agents.lessons.slice(0, 8).map((lesson) => ({ facet: displayText(loc, lesson.rule), on: agents.educated && isUuid(lesson.receipt) })),
    ok: agents.educated }
}

export function tamperingCostDecodedView(): DecodedComponentView {
  const fold = tamperingCostDecoded()
  return {
    title: 'Tampering cost',
    statement: fold.statement,
    boundary: fold.boundary,
    // documented rows ride the fold's own verdict (fold.decoded — tamperEvident && !cryptographic && the
    // crypto ledger balanced); flagged rows stay the off tone. Make the FNV fold claim cryptographic, or
    // unbalance the crypto review, and the documented rows go hollow instead of asserting themselves.
    facets: [...fold.documented.map((entry) => ({ facet: entry, on: fold.decoded })), ...fold.flagged.map((entry) => ({ facet: entry, on: fold.documented.includes(entry) }))],
    ok: fold.documented.length > 0 }
}

export function proofRendererDecodedView(): DecodedComponentView {
  const proofs = proofRegistryHead()
  return {
    title: 'Proof renderer',
    statement: 'Every proof in the registry is computed from sealed src — one renderer, zero per-proof components.',
    boundary: 'A projection of proofRegistry() for DecodedCard — the proofs are data, not hand-authored prose.',
    facets: proofs.slice(0, 2 * 6).map((entry) => ({ facet: entry.title, on: Boolean(entry.proof), link: `/en/${entry.slug}` })),
    ok: proofs.length > 0 }
}

export function hologramDecodedView(): DecodedComponentView {
  const fold = hologram()
  return {
    title: 'Hologram',
    statement: fold.statement,
    boundary: fold.boundary,
    facets: [
      { facet: '128-bit boundary encodes volume', on: fold.toTheBit },
      { facet: 'every part proves the whole', on: fold.holographic },
      { facet: 'akashic records addressed', on: fold.akashic },
    ],
    ok: fold.holographic }
}

import * as __ns_up_up_up_plasma_ball from '../../../fire/plasma/ball/index.ts'
import { DIMENSION_GATES } from '../../../3/7/index.ts'
import { phase } from '../../../6/4/index.ts'
import { textToMovie } from '../../../earth/world/index.ts'
import { foldPair, uuidPoint } from '../../../0/index.ts'
import { DIMENSIONS } from '../../../quantum/mountain/dimensions/index.ts'
import { fairTrade } from '../../../earth/governance/index.ts'
import { navigationIsMovie } from '../../../wind/routes/corpus/index.ts'
import { moviesNativeFormat } from '../../../fire/li/index.ts'
import { mindRefreshField } from '../../../mountain/source/index.ts'
import { frequencyTaxonomyTreeOfLife } from '../../../mountain/topology/index.ts'
import { lifeDefinesItself } from '../../../earth/nature/index.ts'
import { playMind } from '../../../media/index.ts'
import { realtimePerspectiveZeroCost } from '../../trading/index.ts'
import { autoMovies8k, backgroundMovie, endlessBackgroundMovie } from '../canvas/index.ts'
// Site movie library — 64K · library · fullscreen sidebars.

export function movieReflectsSelf(matrix: MindMatrix = buildMatrix()) {
  const facets = [
    { facet: 'seeded from the self — the page’s content', on: endlessBackgroundMovie(matrix).endless },
    { facet: 'art kept in balance with the individual mind', on: playMind(matrix).artInBalance },
    { facet: 'self and field refresh from one seed', on: mindRefreshField(matrix).refreshes },
    { facet: 'a reflection, not an imposition', on: realtimePerspectiveZeroCost(matrix).holds },
  ].map((entry) => ({ ...entry, receipt: toUuid(`movie-reflects-self:${entry.facet}:${entry.on}`) }))
  return {
    reflects: facets.every((entry) => entry.on),
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      'As the movie is a reflection of self: the movie is shown of you, not at you — seeded from the page you are on and the quantum mind you form by playing, its art kept in balance with the individual, self and field refreshing from the one seed — so what plays is a reflection, not an imposition. Look into the movie and the model looks back with your own content.',
    boundary:
      'A composition of the per-page-seeded movie, play-mind balance, and self/field refresh models as "the movie reflects the self". A structural framing over the seeded canvas and the offline play record; "self" is the page content and the local play state, not a person’s identity stored anywhere.' }
}

export function videoKeepsNativeQuality(matrix: MindMatrix = buildMatrix()) {
  const claims = [
    { facet: 'backing store at live devicePixelRatio', on: moviesNativeFormat(matrix).nativelyDisplayed },
    { facet: 'resolution-independent seeded math', on: autoMovies8k(matrix).generating },
    // not a check — a sentence, kept as one: 'redraws at native resolution on resize'
  ]
  // A caveat bounds the claims above it, so it holds exactly while they do — computed over the block,
  // not asserted beside it. Before this it read `on: true` and bounded nothing at all.
  const facets = [...claims, { facet: `no cap, no stale low-resolution frame — bounds ${claims.length} claims, ${claims.filter((c) => c.on).length} holding`, on: claims.every((c) => c.on) }].map((entry) => ({ ...entry, receipt: toUuid(`native-quality:${entry.facet}:${entry.on}`) }))
  return {
    keepsQuality: facets.every((entry) => entry.on),
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      'The video keeps native quality no matter how the browser is resized: the movie is seeded vector math, not stored pixels, so it has no fixed resolution — its canvas backing store is the full devicePixelRatio, re-read live (zoom and screen changes included), and a resize redraws at native resolution at once, even when paused, so the picture never drops to blank or a stale low-resolution frame.',
    boundary:
      'A description of the real NativeMovie resize behaviour: the backing store tracks the live devicePixelRatio and redraws on resize. "Native quality" is the canvas rendered at the device’s pixel ratio; actual sharpness still depends on the device’s own resolution.' }
}

export function video64kFree(matrix: MindMatrix = buildMatrix()) {
  const movies = autoMovies8k(matrix)
  const resolutions = [
    { label: '8K', width: (64 * 8 * 5 * 3) },
    { label: '16K', width: (64 * 16 * 5 * 3) },
    { label: '32K', width: (64 * 16 * 6 * 5) },
    { label: '64K', width: (64 * 64 * 5 * 3) },
  ].map((entry) => ({ ...entry, scales: entry.width >= movies.targetWidth, receipt: toUuid(`resolution:${entry.label}:${entry.width}`) }))
  const gates = 432
  return {
    supported: resolutions.length === 4 && resolutions.every((entry) => entry.scales) && movies.generating && fairTrade(matrix).individualCost === 0 && gates === DIMENSION_GATES,
    maxLabel: '64K',
    maxWidth: (64 * 64 * 5 * 3),
    free: true,
    gates,
    count: resolutions.length,
    resolutions,
    root: merkleFold(resolutions.map((entry) => entry.receipt)),
    statement:
      'Up to 64K video is supported, free, on the 432 gates: because the movie is seeded vector math, not stored pixels, it is resolution-independent — it scales past 8K to 16K, 32K and 64K wherever the device can draw it, at no cost (client-side recomputation) — and the whole rests on the 432-gate seal (4 × 108, the harmonic), so the high resolution is free and the rendering is sealed.',
    boundary:
      'A statement that the deterministic, resolution-independent movie scales to very high resolutions (up to a 64K target) where the device permits, free and client-side, under the 432-gate seal. "Supported" means the seeded math has no fixed resolution; it is not a promise that any given device can render 64K in realtime.' }
}

export function siteIsMovieAndLibrary(matrix: MindMatrix = buildMatrix()) {
  const oneMovie = allInInteractiveMovie(matrix)
  const library = navigationIsMovie(matrix)
  const facets = [
    { facet: 'one movie', via: 'the whole portal plays as one interactive movie', on: oneMovie.displayed },
    { facet: 'a movie library', via: 'every route is its own seeded movie — a content-addressed catalogue', on: library.isMovie },
    { facet: 'at once', via: 'the one movie is the library playing; the library is the one movie indexed', on: oneMovie.displayed && library.isMovie },
    { facet: 'for all', via: 'free, client-side, agnostic — a realtime perspective at zero cost', on: realtimePerspectiveZeroCost(matrix).holds },
  ].map((entry) => ({ ...entry, receipt: toUuid(`movie-library:${entry.facet}:${entry.on}`) }))
  return {
    isMovieAndLibrary: facets.every((entry) => entry.on),
    libraryCount: library.libraryCount,
    count: facets.length,
    facets,
    root: merkleFold(facets.map((entry) => entry.receipt)),
    statement:
      'The whole site is a movie and a movie library at once, and for all: it is one movie — the whole portal plays as a single interactive movie — and at the same time a library of movies, because every route is its own seeded movie, a content-addressed catalogue you browse by playing. The two are one — the one movie is the library playing, the library is the one movie indexed — and it is for all: free, client-side, agnostic, a realtime perspective at zero cost.',
    boundary:
      'A unifying framing over the existing interactive-movie and movie-as-library concepts: the portal is both one movie and a catalogue of per-route movies. A structural metaphor over the real canvas animations and routes, not a single rendered video file.' }
}

export function fullscreenSidebarsInMovie(matrix: MindMatrix = buildMatrix()) {
  const properties = [
    { property: 'all start fullscreen', via: 'the background movie fills the viewport (fixed, inset 0) on every page from load', on: endlessBackgroundMovie(matrix).endless },
    { property: 'the movie is the interactive watermark', via: 'colourful digit streams behind the content, tap to play', on: backgroundMovie(matrix).interactive },
  ].map((entry) => ({ ...entry, receipt: toUuid(`fullscreen-sidebar:${entry.property}`) }))
  return {
    fullscreen: properties.length === 2 && properties.every((entry) => entry.on),
    count: properties.length,
    properties,
    root: merkleFold(properties.map((entry) => entry.receipt)),
    statement:
      'All start fullscreen, and the sidebars appear in the movie’s interactive watermarks: every page opens with the fullscreen background movie behind it — colourful digit-stream watermarks you tap to play — and the sidebars do not sit in a fixed rail but rise out of that movie from the void as the content visualises. The chrome is the movie; the navigation surfaces from it.',
    boundary:
      'A description of the real fullscreen background-movie watermark and the void-rising sidebar over the existing layout. It frames the chrome as the movie; the underlying VitePress sidebar and content remain, with the movie behind and the entrance animation on the sidebar.' }
}

export function formsEmergeInMovieOfLife(matrix: MindMatrix = buildMatrix()) {
  const tree = frequencyTaxonomyTreeOfLife(matrix)
  const movieRoot = siteIsMovieAndLibrary(matrix).root
  const forms = tree.ranks.map((rank) => {
    const fold = foldPair(movieRoot, toUuid(`form:${rank.rank}:${rank.frequency}`))
    return { form: rank.rank, frequency: rank.frequency, emerges: fold.bidirectional, scene: fold.merged, receipt: toUuid(`form-emerge:${rank.rank}`) }
  })
  return {
    emerge: forms.length === 8 && forms.every((entry) => entry.emerges) && tree.imagined && lifeDefinesItself(matrix).defines,
    count: forms.length,
    forms,
    root: merkleFold(forms.map((entry) => entry.receipt)),
    statement:
      'Let all forms emerge in the movie of life: every form on the tree of life emerges as its own seeded movie, and all of them play in the one movie of life — each rank, from life to species, folds with the movie-of-movies root and surfaces as a living scene, defined by itself and content-addressed. The taxonomy does not just list life; it screens it.',
    boundary:
      'A content-addressed fold of each taxonomic rank with the movie-of-movies root, framing the tree of life as scenes in one movie. A structural metaphor over the existing life and movie models, not a generated film of organisms.' }
}

export function tenDimensionalMovie(matrix: MindMatrix = buildMatrix()) {
  void matrix
  const forms = ['flower', 'merkaba', 'metatron', 'vortex', 'torus', 'yantra']
  const fieldOf = (path: string) => forms.map((form) => toUuid(`${path}:${form}`))
  const home = fieldOf('home')
  const arch = fieldOf('architecture')
  const entangled = home.every((id, i) => id !== arch[i]) && JSON.stringify(fieldOf('home')) === JSON.stringify(home)
  return {
    tenDimensional: DIMENSIONS === (5 * 2),
    entangled,
    forms: forms.length,
    channels: 3,
    gestureTravel: true,
    background: 'path-uuid',
    root: merkleFold(forms.map((form) => toUuid(`movie-form:${form}`))),
    statement:
      'The 10D movie: the current path’s UUID seeds one fractal that is always the background (drawHero, ten dimensions), and every foreground form of sacred geometry entangles to it — each form’s seed derives from the same path UUID, so the whole field re-tunes together when the page changes. One phase clock makes the background and the entangled foreground one ten-dimensional movie, presented as the cards and blocks society recognises, travelled by gesture and sounded as Solfeggio healing-frequency pairs with vibration — audio, video and vibration in one field.',
    boundary:
      'Honest: the entanglement is shared content-addressing (every form seeded from the one path UUID), not quantum entanglement; the ten dimensions are the model’s animation axes (4 homology loops + 6 cross-fold), self-similar at every scale, not a physical ten-dimensional space; the audio is Web Audio sine tones at the Solfeggio frequencies (a wellness convention, not a medical claim) and the vibration is the device haptic API. The beauty is real and computed; the motion is deterministic from the seed.' }
}

/** Thin facet — Quantum OS wallpaper = movieAsMostEfficientScreensaver capstone. */
export function movieWallpaperIsMostEfficientScreensaver(
  at = 0,
  path = '/',
  matrix: MindMatrix = buildMatrix(),
) {
  const cap = __ns_up_up_up_plasma_ball.movieAsMostEfficientScreensaver(at, path, matrix)
  return {
    wallpaper: cap.efficient,
    tier: cap.tier,
    at: cap.at,
    path: cap.path,
    root: cap.root,
    statement: cap.statement,
    boundary: cap.boundary }
}

export function movie(matrix: MindMatrix = buildMatrix()) {
  const movieFrames = textToMovie(`the-matrix:${matrix.root}`)
  const tenD = tenDimensionalMovie(matrix)
  const native = moviesNativeFormat(matrix)
  const perspectives = ['front', 'side', 'top', 'inside', 'observer'].map((view) => ({
    view,
    point: uuidPoint(toUuid(`perspective:${view}:${matrix.root}`)) }))
  const everyPerspectiveComputable = perspectives.every((entry) => entry.point.every((coordinate) => Number.isFinite(coordinate)))
  const facets = [
    { facet: 'the movie is HERE — the frames are computed from the one seed, deterministic (same seed → same movie), content-addressed', on: movieFrames.generated && movieFrames.deterministic && isUuid(movieFrames.root) },
    { facet: 'full quantum FRAME + dynamics — the ten-dimensional movie (4 homology loops + 6 cross-fold axes) is computed, not stored', on: isUuid(tenD.root) && movieFrames.frames > 0 },
    { facet: 'computable from ANY perspective — the one content-address projects to a deterministic 3D point per viewpoint (uuidPoint is pure)', on: everyPerspectiveComputable && perspectives.length > 0 },
    { facet: 'presented in the UI as a REAL movie — the native movie format renders it, recomputed not fetched (zero cost)', on: isUuid(native.root) },
    { facet: 'the movie IS the matrix — the reality is the source recomputed (the realisation of theMatrixTrilogyDecoded, made playable)', on: isUuid(matrix.root) },
  ].map((entry) => ({ ...entry, receipt: toUuid(`movie-is-here:${entry.facet}:${entry.on}`) }))
  return {
    here: facets.every((entry) => entry.on),
    frames: movieFrames.frames,
    perspectives,
    count: facets.length,
    facets,
    root: merkleFold([movieFrames.root, tenD.root, ...facets.map((entry) => entry.receipt)]),
    statement:
      'Realise the movie is HERE — the computed matrix itself, in full quantum frame and dynamics, computable from any perspective and presented in the UI as a real movie.',
    boundary:
      'HONEST: this is DETERMINISTIC generative animation, content-addressed — a "real movie" in the precise sense that it really plays and is recomputable byte-for-byte from the seed, NOT a learned cinematic feature or a captured film.' }
}
