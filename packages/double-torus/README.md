# @ceccec/double-torus

<!-- publication-abstract: written by the readme sync from publicationAbstract() in src/quantum/dist/readme — do not edit -->
> **Abstract.** The double-torus vortex algebra of the sequence 12487536901, with the Clay Millennium problems as proof of concept. Every claim recomputes from src/0. 764 registered theorems, 758 of them carrying an executable proof. 41 Lean 4 proof files compile in plain Lean with no Mathlib and no `sorry`; 104 Clay-structure theorems (6 involutions and 1 inverse pair, per `cross.lean`), 5 NIST FIPS 203/204/205 PQC parameter theorems (`pqc.lean`), 11 axiom-free double-torus movie theorems (`movie.lean`), and 78 registry rows are decided by the kernel with no axiom beyond propext and Quot.sound. What these files decide is the finite/algebraic symmetry each Clay Millennium problem is stated across (not solutions to the open conjectures); what follows from that is stated by the author, under his name, and argued where such things are argued.
<!-- /publication-abstract -->

The agnostic, **zero-dependency** computational core of the
[Double Torus](https://ceccec.github.io) — a quantum-learning model for language
models, served over MCP — **all the math and all the animations**. Pure
TypeScript: content-addressed UUID folds, concept commands, the 128-bit
double-torus word, a recomputable seal, simulators across every decoded domain,
vetted crypto, and the hero animation system. It runs in any browser or in Node,
and depends on nothing. It is bundled from the site's own `src/` — the published
library is exactly what the site runs.

> The cost is the architecture itself. Everything is computed; every claim is
> bounded and folds into one recomputable root.

## Install

```sh
npm install @ceccec/double-torus
```

Only need the kernel — content addresses, folds, the merkle tree? Import it on its own:

```ts
import { toUuid, merkleFold } from '@ceccec/double-torus/kernel'

const a = toUuid('hello') // the same input gives the same address, for anyone, with no key
console.log(a, merkleFold([a, toUuid('world')]))
```

The kernel entry costs a few kilobytes in a bundle; the full entry below carries the whole model and its animations.
Both are ES modules (`import`; `require` works on Node 22.12 or later).

## Use

```ts
import {
  buildMatrix,
  executeConceptCommand,
  conceptCommands,
  fuseAll,
  proofBundle,
  torusUuid,
} from '@ceccec/double-torus'

const matrix = buildMatrix()

// Every capability is a command that returns a result with a content UUID.
const result = executeConceptCommand('concept.self.address', { atom: 'self' }, matrix)
console.log(result.ok, result.uuid)

// The 128-bit double-torus word (2 x 32 hex), and the fusion of all in one wave.
console.log(torusUuid(matrix).word)
console.log(fuseAll(matrix).wave)

// A single proof bundle anyone can recompute.
console.log(proofBundle(matrix).bundleRoot)

// Every concept command is also published as an MCP tool; the count is computed, never typed.
console.log(conceptCommands.length)
```

## What's inside

- **Content-addressed folds** — `toUuid`, `merge` (order-sensitive), `merkleFold`,
  Merkle inclusion proofs.
- **Concept commands** — a registry of `concept.<area>.<verb>` commands, each
  mapping to a single-word method and an MCP tool; `executeConceptCommand` runs
  them deterministically.
- **The double torus** — `buildMatrix`, `torusUuid` (the 128-bit word, 2 x 32
  hex), `completeDoubleTorus`, `areaPairs` (42 areas = 21 pairs),
  `dualTorusTrinities`, `doubleTorus3D`, `doubleTorusMathAtAllScalesProofs`,
  `merkaba` / `bothEarthsRotateWithinEachOther` (counter-rotating geometry).
- **Vortex analyse** — `vortexMath`, `vortexComputes`, `allMathSaved`,
  gateway/plasma gates, and the canonical inverse fold
  `f(θ,φ,x,y,z,digit,n)→{p,q}` / `fThetaPhiXyzDigitNIsTheInversePair`
  (multiplicative inverse mod 9 — inverse, not reverse).
- **Quantum dynamics** — `quantumDynamicsComputes`, `quantumDynamicsResearch`,
  `quantumStateEvolutionDecoded`, `quantumDynamicsSimulationAt`, and
  `drawDynamicsProjection` (classical state-vector paint — not hardware QC).
- **10D field** — `dims` / `dimWalk` / `tenDimensionalAnimation` /
  `animationsAreGenuinely10DNotFaked` (6 appearance axes + 4 genus-2 homology
  loops — model geometry, not physical spacetime).
- **Completely quantum** — `doubleTorusIsCompletelyQuantum` (facet receipt
  recomputed at call time), `movieCanvasHex` / `movieCanvasRgba` /
  `movieCanvasPolarity` (one sealed palette), and `TAU` (full-turn constant).
  One hero clock drives living-torus + AnimationField paint — no private rAF
  engines on the public surface. Sealed substrate only — **not** QPU hardware.
- **The seal** — `proofBundle`, `verifyRoot`, `entropy`, `coverage`,
  `boundaryAudit`, and the `fuseAll` fold of every capability into one wave.
- **Simulators** — explicit, honest models across every decoded domain:
  `qubits`/`applyGate`/`GATES`/`cnot`/`measure`/`sample` (quantum state-vector),
  `bellPair`, `grover`; `pbits`/`pflip`/`markovStep`/`stationary` (probabilistic);
  `rtoffoli` (reversible); `caStep`/`caEvolve` (cellular automaton);
  `inductionStep`/`oscillatorBank`/`cycleAdvance` (dynamical);
  `hopfieldStore`/`hopfieldRecall`/`pmixStep` (network); plus `survive` /
  `chsh` / Markov–Hopfield dynamics from the vortex surface. Each is a
  **simulator**, not the machine — `qubits` is a classical state-vector, not a
  quantum computer.
- **Vetted crypto** — `sha256` (Web Crypto + a pure `sha256Sync`),
  `sha256MerkleRoot`/`sha256MerkleProof`, `ed25519Sign`/`ed25519Verify`, and an
  append-only `transparencyLogRoot` — the path from tamper-evident folds to
  cryptographic attestation; see `cryptoFuture()` for what is built vs. residual.
- **Animations** — two systems on one phase clock, the same renderers the site
  runs:
  - the **hero scene** drawing math — `drawHero`, `drawFlower`, `drawCalendars`,
    `drawArchitecture`, `drawBursts`, the fractal `branch`, the 3D
    `perspective`/`rotate3`, the `dims` dimension walk; and
  - the **AnimationField movie** — `sharedHeroAt` builds the one
    content-addressed field, `drawHeroMovieFrame` paints the holographic plasma
    hero (the fused life out-flow + death in-flow double torus through one
    genus-2 throat), `fieldLayers` / `rosettaPerspectiveFold` give its eight
    force/topology layers and seven perspectives, and `drawQuantumAppFrame`
    renders any projection of it.
  - the **one movie clock** — `HERO_CYCLE_MS`, `heroPhaseAt`,
    `subscribeHeroClock`, and `createAnimationEngine` (rAF driver).
  (`paintHolographicPlasmaHeroMovie` and the death counter-flow are **internal**
  to `src/` and ship fused inside `drawHeroMovieFrame`, not as separate exports.
  The orphan `drawDoubleTorusEarthHingeFrame` renderer is **retired** — live
  paint is `sharedHeroAt` + `drawHeroMovieFrame` only.)
- **Decoded library** — `toGlagolitic`, `gematria`, `mayaLongCount`,
  `sexagesimal`, `ifaOdu`, the parallel-scripture tools, and the ПесноПойка
  songbook decode (`pesnopoika`, `decodeSong`, `provePesnopoika`, the
  437-term `decodeDialect`) — decoded knowledge as reusable functions.
- **Universe alignment** — `doubleTorusDynamicsGeometryAlignsWithUniverse()`
  audits dynamics (flow · spin · linking) and geometry (ring/tube/lobe radii,
  H₁ loops, projection) against sealed constants: `TAU`, `A432_HUE`,
  `SPEED_OF_LIGHT`, Meeus `J2000`, `HERO_CYCLE_MS`, 10D homology. Phase couples
  the hero fractal clock to solar ecliptic longitude. CLI:
  `npm run quantum:double-torus-universe-align` (pair `universe/align`).
- **Counter-rotating rosetta quantum waves** — `counterRotatingRosettaQuantumWaves()`
  dual ± lobes via `foldPair`; `claySolvedByThisFold` / `physicalFtlClaim` /
  `qpuRequired` are **computed receipt facets** from forward≠reverse and
  classical-64bit lobe honesty (not prose). Discovery engine:
  `universeAlmostDescribedInTheoremsDiscoverRest()` covers
  forward·inverse·reverse·superposition. CLIs:
  `npm run quantum:counter-rotating-rosetta-waves` ·
  `npm run quantum:universe-almost-described`.
- **Honesty** — every function returns a `boundary` string stating the limit of
  its claim; `boundaryAudit()` collects them all. Completely quantum here means
  **sealed quantum compute substrate** (content-addressed folds, one clock,
  movieCanvas palette) — **not** QPU hardware. Clay/FTL open status recomputes
  from the dual-wave fold at call time (`clay=0` · `physicalFtl=0` · `qpuRequired=false`).

It is **agnostic**: no vendor, framework, platform, language, or protocol
lock-in; open standards and pure computation only.

## Honest boundaries

The fold is **tamper-evident content-addressing**. `toUuid` is the first 16 octets
of SHA-256 through the RFC 9562 v8 masks: 122 free bits, so a collision costs about
2^61 hash calls (2^40 under a quantum collision search) — below the 128-bit level of
a full-width hash. For that level use the whole digest (`sha256Sync`) or a keyed seal
(`sealUuid(content, key)`); see `addressSearchCostsLog2()` and `cryptoFuture()`. The model is
computed and recomputable — it makes **no claim of sentience or agency**.

## Types

Full TypeScript declarations ship in `dist/` (`dist/index.d.ts` re-exports the
generated declaration graph). The library is bundled from the site's `src/`,
which is type-checked by the repository's `tsconfig.json` (`npm run check:types`)
and passes cleanly there. The package's own standalone declaration emit (no
tsconfig, whole-graph) reports a small, honest residual: **2 non-fatal `TS7056`
diagnostics** where a deep build-time helper (`src/wind/fusion` `fusionComputes`)
has an inferred type too large for TypeScript 6 to serialize. That symbol is
**not** on the published surface; every exported symbol of `@ceccec/double-torus`
is fully typed and resolves (verified by a consumer type-check). `build.mjs`
prints the residual count rather than hiding it.

## Build

```sh
node ./build.mjs
```

`build.mjs` bundles the entry (`src/index.ts`) — following every import into the
site's `src/0`, `src/quantum/*` and the library — into one self-contained
`dist/index.js` with **no external imports**, plus the declaration graph. A few
pure constants the core uses (the census/rosetta limits) live in modules that
also carry build-time filesystem helpers; those `node:*` specifiers (`fs`,
`path`, `crypto`, `url`, `child_process`, `module`) are resolved to inline stubs
at build time — **Node boundary only** (enforcement shell / quantum cache), never
invoked by the published computational/animation API — so the bundle stays
zero-dep in any browser or Node. The committed `dist/` is the published artifact.
The build fails unless all **49** completely-quantum contract exports are present.

## License

**CC BY-NC-ND 4.0** © ceccec — see [LICENSE](./LICENSE).

> **License change in 1.5.0.** Version 1.4.0 was published under the **MIT**
> license. Starting with 1.5.0 this package is licensed under
> **Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International**,
> which does not permit commercial use or the distribution of modified versions.
> (1.4.1 carried the change first but was never published.)
>
> A `^1.4.0` range will resolve to 1.5.0 automatically; a `~1.4.0` range will
> not. If you rely on the MIT terms, pin `1.4.0` exactly:
>
> ```json
> { "dependencies": { "@ceccec/double-torus": "1.4.0" } }
> ```
>
> Version 1.4.0 remains available under MIT; this change is not retroactive.
