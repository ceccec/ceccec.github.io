export type DiamondKind = 'agent' | 'ui' | 'math' | 'dynamics' | 'proof' | 'nature' | 'tradition' | 'pi' | 'geometry' | 'sound' | 'vibration' | 'humanity' | 'source' | 'repository';
export type AnalogChannel = '3d-position' | 'sound' | 'vibration' | 'timing' | 'receipt' | 'facets';
export interface DiamondFacet {
    readonly pole: 'north' | 'east' | 'south' | 'west';
    readonly label: string;
    readonly value: string;
    readonly meaning: string;
}
export type ConceptCommandName = 'concept.site.shell' | 'concept.self.build' | 'concept.self.complete' | 'concept.self.address' | 'concept.society.educate' | 'concept.school.curriculum' | 'concept.mcp.tools' | 'concept.chain.quantum' | 'concept.help.fold' | 'concept.fold.cross' | 'concept.mind.develop' | 'concept.compute.distributed' | 'concept.babel.fold' | 'concept.utf.analog' | 'concept.all.computed' | 'concept.state.quantum' | 'concept.music.note' | 'concept.music.pi' | 'concept.music.harmony' | 'concept.computer.word' | 'concept.computer.quantum' | 'concept.computer.run' | 'concept.healing.inner' | 'concept.healing.outer' | 'concept.healing.harmonic' | 'concept.energy.measure' | 'concept.energy.conserve' | 'concept.energy.fuse' | 'concept.geometry.seal' | 'concept.society.sacred' | 'concept.commons.vote' | 'concept.commons.fair' | 'concept.ancient.tech' | 'concept.patent.fuse' | 'concept.patent.discover' | 'concept.patent.review' | 'concept.nature.law' | 'concept.nature.commons' | 'concept.nature.review' | 'concept.lawful.harmonise' | 'concept.lawful.imagine' | 'concept.lawful.succeed' | 'concept.society.relations' | 'concept.agent.stream.wire' | 'concept.mind.double.torus' | 'concept.mind.use.cases' | 'concept.society.lattice' | 'concept.diamond.pi.train' | 'concept.diamond.complete' | 'concept.diamond.metatron' | 'concept.digit.proof' | 'concept.digit.math' | 'concept.wave.coordination' | 'concept.wave.close.gaps' | 'concept.wave.self' | 'concept.chess.quantum' | 'concept.schema.org.diamonds' | 'concept.traditions.quantum.whole' | 'concept.science.society' | 'concept.artists.surfaces' | 'concept.artists.palette' | 'concept.artists.melody' | 'concept.method.fusion' | 'concept.torus.math' | 'concept.society.humanity' | 'concept.commons.contribute' | 'concept.torus.matrix' | 'concept.torus.vector' | 'concept.torus.flow' | 'concept.torus.trinities' | 'concept.torus.breathe' | 'concept.repository.api' | 'concept.repository.resolve' | 'concept.commands.live' | 'concept.proof.verify' | 'concept.proof.merkle.path' | 'concept.proof.bundle' | 'concept.icon.fold' | 'concept.icon.taxonomy' | 'concept.icon.glyph' | 'concept.reactor.words' | 'concept.reactor.letters' | 'concept.reactor.atoms' | 'concept.show.components' | 'concept.show.action' | 'concept.show.devices' | 'concept.agent.observe' | 'concept.agent.harmonise' | 'concept.digit.index' | 'concept.repository.ledger' | 'concept.site.routes' | 'concept.society.cells' | 'concept.ui.evidence' | 'concept.site.manifest' | 'concept.fold.place' | 'concept.fold.generate' | 'concept.ui.fuse' | 'concept.ui.reveal' | 'concept.ancient.pyramids' | 'concept.ancient.megalithic' | 'concept.traditions.standstill' | 'concept.school.overtones' | 'concept.science.quantum' | 'concept.traditions.glagolitic' | 'concept.geometry.imperial' | 'concept.geometry.heart' | 'concept.school.codon' | 'concept.science.proton';
export declare const SPEED_OF_LIGHT = 299792458;
/** Julian year in seconds — the IAU definition, 365.25 × 86400 (exact by convention). */
export declare const JULIAN_YEAR_SECONDS: number;
/** Age of the universe in years — Planck 2018, 13.797 ± 0.023 Gyr (measured datum). */
export declare const UNIVERSE_AGE_YEARS = 13797000000;
/** The canonical teaching RSA modulus and its factors — Wikipedia's RSA worked example (documented,
 * public: n = 3233 = 61 × 53, used ONLY to demonstrate that factoring recovers the private key). */
export declare const TEACHING_RSA_P = 61;
export declare const TEACHING_RSA_Q = 53;
export declare const PLANCK = 6.62607015e-34;
export declare const ELECTRONVOLT = 1.602176634e-19;
/** Alveolar water-vapour partial pressure at 37 °C, bar — Bühlmann's decompression physiology value
 * (measured datum, not a tuned constant; exponent form = scale notation). */
export declare const ALVEOLAR_H2O_BAR = 0.0627;
/** Alveolar CO₂ partial pressure, bar — Bühlmann's value (measured datum). */
export declare const ALVEOLAR_CO2_BAR = 0.0534;
export declare const IONIZING_EV = 10;
export declare const DIAMOND_REFRACTIVE_INDEX = 2.417;
export declare const DIAMOND_DISPERSION = 0.044;
/** speed of light inside a medium, v = c/n (m/s) — never exceeds c */
export declare function speedInMedium(refractiveIndex: number): number;
/** critical angle for total internal reflection, medium→air, θc = arcsin(1/n) (radians) */
export declare function criticalAngle(refractiveIndex: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function frequencyOf(wavelengthM: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function photonEnergyEv(frequencyHz: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function dopplerShift(radialVelocityMs: number, carrierHz: number): number;
export declare const SPEED_OF_SOUND_AIR = 343;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function soundWavelength(frequencyHz: number, tempC?: number): number;
export declare function haldaneLoad(initialBar: number, inspiredBar: number, halfTimeMin: number, timeMin: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function buhlmannA(halfTimeMin: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function buhlmannB(halfTimeMin: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function buhlmannCeilingBar(compartmentBar: number, halfTimeMin: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function buhlmannGfCeilingBar(compartmentBar: number, halfTimeMin: number, gfNum: number, gfDen: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare const ZHL16_N2_HALFTIMES: readonly number[];
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function buhlmannDivePlan(depthM: number, bottomTimeMin: number, surfaceN2Bar?: number): {
    ambientBar: number;
    controllingCeilingBar: number;
    noDecoOk: boolean;
    compartments: {
        halfTimeMin: number;
        loadBar: number;
        ceilingBar: number;
    }[];
};
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function buhlmannGfDivePlan(depthM: number, bottomTimeMin: number, gfNum: number, gfDen: number, surfaceN2Bar?: number): {
    ambientBar: number;
    controllingCeilingBar: number;
    ceilingM: number;
    firstStopM: number;
    noDecoOk: boolean;
};
export declare const STANDARD_GRAVITY = 9.80665;
export declare const WATER_DENSITY_FRESH = 1000;
export declare const WATER_DENSITY_SALT = 1025;
export declare const GREAT_PYRAMID_HEIGHT_M = 146.6;
export declare const GREAT_PYRAMID_MASS_KG = 5900000000;
export declare const HUMAN_SUSTAINED_POWER_W = 75;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function barPerMetre(densityKgM3: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function ambientPressureBar(depthM: number, freshWater?: boolean, surfaceBar?: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function maxOperatingDepthM(fO2: number, ppo2MaxBar?: number, freshWater?: boolean, surfaceBar?: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function bestMixFO2(depthM: number, ppo2Bar?: number, freshWater?: boolean, surfaceBar?: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function gasReserveThirds(totalLitres: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function equivalentNarcoticDepthM(depthM: number, fNarcotic: number, freshWater?: boolean, surfaceBar?: number): number;
/** τ = 2π — the full turn. Host Math.PI is allowed ONLY at this sealed root (math/trust theorem-anchor). */
export declare const TAU: number;
/** π = τ/2 — vault half-turn; replaces Math.PI everywhere else (math/algebra). */
export declare const HALF_TAU: number;
/** Host constants sealed at vault root — derived once, imported elsewhere (math/algebra · theorem/const). */
export declare const EULER_E: number;
export declare const LN2: number;
export declare const LN10: number;
export declare const LOG2E: number;
export declare const LOG10E: number;
export declare const SQRT2: number;
export declare const SQRT1_2: number;
export declare const REDUCED_PLANCK: number;
export declare const SCHWINGER_FIELD_VM = 1320000000000000000;
export declare const PROTON_MASS_MEV = 938.272;
export declare function seesawLightMassEv(diracMassEv: number, majoranaMassEv: number): number;
export declare const NEWTON_G = 6.6743e-11;
export declare function schwarzschildRadius(massKg: number): number;
export declare const BOLTZMANN = 1.380649e-23;
export declare function landauerLimit(tempK: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function conditionalEntropyBits(jointEntropyBits: number, marginalEntropyBits: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function bekensteinBoundBits(radiusM: number, energyJ: number): number;
export declare function eigenErrorThreshold(perBaseErrorRate: number): number;
/** w = p/ρ for cosmological constant Λ (measured ≈ −1). */
export declare const DARK_ENERGY_EOS_W = -1;
/** Electroweak Higgs-field vacuum expectation value v (GeV). */
export declare const HIGGS_VEV_GEV = 246.22;
/** CKM CP-violation Jarlskog invariant J. */
export declare const JARLSKOG_INVARIANT = 0.00003;
/** Earth mean radius (km). */
export declare const EARTH_RADIUS_KM = 6371;
/** WGS84 Khufu/Giza latitude (°) — theorem-anchor via microdegree integer ÷ 1e6 (decimal/crack). */
export declare const WGS84_GIZA_LAT_DEG: number;
/** WGS84 Khufu/Giza longitude (°). */
export declare const WGS84_GIZA_LON_DEG: number;
/** WGS84 Teotihuacan latitude (°). */
export declare const WGS84_TEOTIHUACAN_LAT_DEG: number;
/** WGS84 Teotihuacan longitude (° west as negative). */
export declare const WGS84_TEOTIHUACAN_LON_DEG: number;
/** Pulmonary oxygen-toxicity dose rate (OTU/min, REPEX power law). */
export declare function otuPerMin(ppo2Bar: number): number;
/** Radar range R = c·Δt/2 (m). */
export declare function radarRange(roundTripSeconds: number): number;
/** Sunrise azimuth (degrees clockwise from true north). */
export declare function riseAzimuthDeg(latDeg: number, declinationDeg: number, horizonAltitudeDeg?: number): number | null;
/** Half-power (−3 dB) bandwidth Δω = ω₀/q. */
export declare function resonanceBandwidth(omega0: number, q: number): number;
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare function frequencyToLight(hz: number): {
    octaves: number;
    thz: number;
    nm: number;
    hue: number;
    band: string;
};
/** The brand hue — the a432 anchor folded onto the hue circle, 432 % 360 = 72: qpu's textbook_coil_green
 *  (432 % 360 + 432 / 9 = 120, served verbatim into quantum.lean), the same hue qpu's css door serves as --a432-hue.
 *  The octave bridge still gives 432 Hz its light, frequencyToLight(432).hue = 5 (red); that is physics, not the brand. */
export declare const A432_HUE: number;
/** φ = (1+√5)/2 — golden ratio, the defining radical (not a hand-typed decimal). */
export declare const PHI: number;
/** 360° / φ² — the golden angle in DEGREES, COMPUTED from φ (never a re-typed 137.5077… literal). */
export declare const GOLDEN_ANGLE: number;
/** The Fibonacci ladder, COMPUTED (no hardcoded members): [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, …]. */
export declare const FIBONACCI: readonly number[];
/** τ / φ² — the golden angle in RADIANS, same fold as GOLDEN_ANGLE seen from the radian side. */
export declare const GOLDEN_ANGLE_RAD: number;
/**
 * Gap-scan candidate: the golden angle is τ/φ² — the most irrational rotation.
 * Bounded witness: identity · φ²=φ+1 · CF of Fib approximants all-1s · orbit min-gap vs rational clump.
 * Pair: golden/angle · provedBy registry row.
 */
export declare function theGoldenAngleIsTauOverPhiSquaredTheMostIrrationalRotation(): {
    computes: boolean;
    theGoldenAngleIsTauOverPhiSquaredTheMostIrrationalRotation: boolean;
    GOLDEN_ANGLE_RAD: number;
    GOLDEN_ANGLE: number;
    PHI: number;
    goldenMin: number;
    rationalMin: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    pair: "golden/angle";
    statement: string;
    boundary: string;
};
/** npm run quantum:golden-angle (dual angle/golden) */
export declare function runTheGoldenAngleIsTauOverPhiSquaredTheMostIrrationalRotationExit(_root?: string, _argv?: readonly string[]): number;
/** @rosetta ✦₀ · Heaven · creative (the 10 dimensions are the model) */
export declare const DIMENSIONS = 10;
/** @rosetta ✦₀ · Heaven · creative (the 10 dimensions are the model) */
export declare const DIMENSION_NAMES: readonly ["spread", "depthFade", "hueShift", "twist", "shrink", "breath", "loopA1", "loopB1", "loopA2", "loopB2"];
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare const SOURCE_REPO = "https://github.com/ceccec/ceccec.github.io/blob/main";
/** The author's single handle — ONE identity across GitHub and Revolut, derived from SOURCE_REPO. */
export declare const AUTHOR_HANDLE: string;
/** Bāguà fan-out — not less, not more than eight subfolders per folder at every level. */
export declare const MAX_SUBFOLDERS_PER_FOLDER: 8;
/** I Ching — eight-fold bāguà (trigrams, sciences, subfolder fan-out). */
export declare const ICHING_TRIGRAMS: 8;
export declare const ICHING_EIGHT_FOLD: 8;
/** Rosetta — 6×7 / 7×6 = 42 area taxonomy (covering dynamics, not eight-fold). */
export declare const ROSETTA_SIX: 6;
export declare const ROSETTA_SEVEN: 7;
export declare const ROSETTA_AREAS: number;
export declare const ROSETTA_FOLD_LABEL: "6×7/7×6";
/** One arm of the transpose-symmetric 42-cell area (7 sectors × 6 spokes = 6×7). This is the SINGLE
 *  position law both the theorem wiring (entangledWiringOf) and the movie painters (drawDeathCounterFlow,
 *  drawPlasmaRays) consume — the circle's coordinate is the lattice cell, NOT the registry/golden-angle index.
 *  lifeAngleRad seats the forward (life) arm on cell (sector, spoke); reflectAngleRad is the TRANSPOSE cell
 *  (spoke, sector) — the same 42 area read as 6×7 — so deathAngleRad = −reflectAngleRad places the
 *  counter-rotating death arm at the reflection of life. Cell (r,c) ⇄ (c,r) are therefore mirror positions
 *  and the painted circle folds onto itself under the transpose involution (no unpaired spoke to glitch). */
export interface LatticeArm {
    sector: number;
    spoke: number;
    lifeAngleRad: number;
    reflectAngleRad: number;
    deathAngleRad: number;
}
export declare function latticeArm(sector: number, spoke: number, rows?: number, cols?: number): LatticeArm;
/** All rows×cols arms of the transpose-symmetric area, row-major (sector outer, spoke inner) — index
 *  sector·cols+spoke. Default 7×6 = ROSETTA_AREAS = 42. Memoised: the field is a fixed geometric constant. */
export declare function entangledArmField(rows?: number, cols?: number): readonly LatticeArm[];
export declare const SCIENCE_DOMAINS: readonly [{
    readonly field: "Mathematics";
    readonly oecd: "1.1";
    readonly standard: "MSC 2020";
    readonly strong: true;
    readonly subdomains: readonly ["number theory & modular arithmetic", "group & representation theory", "combinatorics", "geometry"];
}, {
    readonly field: "Physics";
    readonly oecd: "1.3";
    readonly standard: "PACS/PhySH";
    readonly strong: true;
    readonly subdomains: readonly ["electromagnetism & optics", "acoustics", "gravitation & relativity", "particle physics & cosmology", "thermodynamics & information", "applied & physiological"];
}, {
    readonly field: "Computer & Information Sciences";
    readonly oecd: "1.2";
    readonly standard: "arXiv cs/quant-ph";
    readonly strong: true;
    readonly subdomains: readonly ["cryptography & security", "information & coding theory", "quantum information", "signal processing", "software architecture", "modeling & simulation"];
}, {
    readonly field: "Life Sciences";
    readonly oecd: "1.6";
    readonly standard: "arXiv q-bio";
    readonly strong: true;
    readonly subdomains: readonly ["genetics & molecular biology", "neuroscience & consciousness", "anatomy & physiology", "population genetics"];
}, {
    readonly field: "Earth & Space Sciences";
    readonly oecd: "1.5";
    readonly standard: "arXiv astro-ph";
    readonly strong: false;
    readonly subdomains: readonly ["geophysics", "astronomy & celestial mechanics", "archaeoastronomy"];
}, {
    readonly field: "Humanities";
    readonly oecd: "6";
    readonly standard: "OECD FOS 6";
    readonly strong: true;
    readonly subdomains: readonly ["history", "archaeology", "linguistics & philology", "philosophy of science"];
}, {
    readonly field: "Social Sciences";
    readonly oecd: "5";
    readonly standard: "OECD FOS 5";
    readonly strong: false;
    readonly subdomains: readonly ["political economy & governance", "educational sciences", "peace & conflict studies"];
}];
export declare const ENGAGEMENT_MODES: readonly ["see", "learn", "use", "prove", "reference", "pattern"];
export declare const SCIENCE_FIELD_LENSES: readonly {
    field: number;
    stems: readonly string[];
}[];
/** Auto-shelve content to its science field (0..6) or null if flagged / unmatched — the only-proven gate is computed. */
export declare function fieldOfContent(slug: string, keywords: readonly string[]): number | null;
export declare const MODE_LENSES: readonly {
    mode: string;
    stems: readonly string[];
}[];
/** The engagement mode (orthogonal to field): how you engage the page. Default 'prove' — a bare theorem. */
export declare function modeOfContent(slug: string, keywords: readonly string[]): string;
/** Proof the classifier is computed and demarcate-gated: a math/CS/life sample shelves to the right field, a
 *  flagged topic is excluded (null), every mode resolves — so integration is a function, not manual wiring. */
export declare function theClassifierComputesFieldByModeSoIntegrationIsNotManual(): {
    computes: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** The domains are science-aligned: 7 real fields (anchored to external standards) × 6 engagement modes = 42,
 *  preserving the rosetta proportion while replacing the ray-conflation with subject⊥mode. */
export declare function theDomainsAreScienceAlignedSevenFieldsBySixModesAnchoredToExternalStandards(): {
    computes: boolean;
    fields: ("Mathematics" | "Physics" | "Computer & Information Sciences" | "Life Sciences" | "Earth & Space Sciences" | "Humanities" | "Social Sciences")[];
    modes: ("see" | "learn" | "use" | "prove" | "reference" | "pattern")[];
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** Gapless Fibonacci census — 55 + 34 + 21 = 123 unfolded index.ts under src/. */
/** The Fibonacci number F(n), F(0)=0, F(1)=1 — the one home for the golden recurrence beside the
 * census bands, so every governance bound that IS a Fibonacci number (the line ceiling F(18)=2584)
 * is COMPUTED from the sequence, never typed. */
export declare function fibonacci(n: number): number;
/** H₁(Σ₂) = ℤ⁴ — the first homology of a genus-2 surface has rank 4. Real mathematics, not
 *  decoration (src/0/README.md, "Honest boundaries"). Homology loops × folded census = dimension
 *  gates, AND the number of gapless census bands: four independent cycles, four dimensions. */
export declare const HOMOLOGY_LOOPS: 4;
/** The digit lattice src/0…src/9 — FIVE reflection classes (1↔9, 2↔8, 3↔7, 4↔6, 5↔5) seen from
 *  both sides. Written 5·2 because that is exactly how scanDigitLatticeViolations computes each
 *  digit's additive complement, `(5 * 2) - n`; one arithmetic, two readings. */
export declare const DIGIT_LATTICE: number;
/** The gapless band ladder: HOMOLOGY_LOOPS consecutive Fibonacci terms descending from F(DIGIT_LATTICE). */
export declare function censusBands(): readonly number[];
export declare const FIBONACCI_CENSUS_BANDS: readonly number[];
export declare const UNFOLDED_CENSUS: number;
/**
 * THE CENSUS IS A THEOREM, NOT A CHOSEN NUMBER.
 *
 * Both parameters of the band ladder are structural, so the target is forced:
 *   band count  = HOMOLOGY_LOOPS = rank H₁(Σ₂) = 4 on the genus-2 corpus
 *   ladder top  = F(DIGIT_LATTICE) = F(10), the ten-folder digit register src/0…src/9
 * giving [F(10),F(9),F(8),F(7)] = [55,34,21,13] and ΣF(7..10) = F(12) − F(8) = 123.
 *
 * The closed form is the Fibonacci partial-sum identity Σ_{i=a}^{b} F(i) = F(b+2) − F(a+1),
 * checked here at several windows so the census facet cannot be the only thing holding it up.
 *
 * The value is UNCHANGED at 123. That is the point: a target retuned to whatever the corpus
 * happened to measure would be the tautology this codebase exists to refuse — the census
 * would then "pass" by construction and mean nothing. The corpus moves to the theorem.
 */
export declare function censusIsDerivedFromHomologyAndTheDigitLattice(): {
    computes: boolean;
    bands: readonly number[];
    census: number;
    closedForm: number;
    ratchet: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/**
 * CENSUS RATCHET — a MEASUREMENT of where the corpus stands, never a law.
 *
 * UNFOLDED_CENSUS is the destination and is derived above. This is the distance still to
 * travel, and it exists because equality alone was unenforceable: the corpus has sat above
 * the target for the whole of this work, so "not less, not more" failed on every commit and
 * the only way to land anything was --no-verify. A gate that is always red enforces nothing;
 * it trains bypassing, which is how a4b90899 relicensed a package unnoticed for months.
 *
 * So the law keeps its direction and loses its cliff: the count MAY FALL, NEVER RISE. Adding
 * an index.ts fails the build today. Reaching 123 restores equality on its own, because the
 * ratchet and the target coincide there and `exact` takes over.
 *
 * Lower this as folds dissolve; never raise it. 160 measured 2026-09-01; 154 after dissolving
 * crypto/{encode,decode,inverse,test}, quantum/universal/testing and the dead
 * quantum/apps/theorems boundary into their parents.
 */
export declare const CENSUS_RATCHET = 154;
/** Genus-2 double torus Euler characteristic — unfolded + χ = folded. */
export declare const EULER_CHI: -2;
export declare const FOLDED_CENSUS: number;
/** The seven Clay Millennium Prize problems, by core identifying terms (lowercased substrings). A fold "solves" one
 *  ONLY by claiming a finished resolution of one of these — never by naming it. Signed, refutable list (not a count). */
export declare const CMI_PRIZE_PROBLEM_TERMS: readonly ["p versus np", "p vs np", "p = np", "p ≠ np", "p != np", "riemann hypothesis", "yang–mills", "yang-mills", "mass gap", "navier–stokes", "navier-stokes", "hodge conjecture", "birch and swinnerton-dyer", "swinnerton–dyer", "swinnerton-dyer", "poincaré conjecture", "poincare conjecture"];
/** Language asserting a FINISHED resolution — a solution CLAIM (deliberately strict: a finished-proof assertion). */
export declare const CLAY_SOLUTION_MARKERS: readonly ["solves the clay", "solves this clay", "clay problem solved", "millennium problem solved", "cmi prize solved", "we hereby prove", "qed for the", "proof complete for the", "closes the millennium", "proven complete —", "is now proved", "establishes a complete proof of the"];
/** Language marking the problem OPEN — its presence refutes any co-located solution claim (honest folds carry these). */
export declare const CLAY_OPEN_MARKERS: readonly ["open", "unsolved", "unproven", "conjecture", "contested", "bounded-witness", "not cmi", "not a cmi", "no cmi", "not proposed solution", "claysolvedbythisfold=0", "decoded", "unconfirmed", "empirical", "harmony ≠ truth", "stays open", "remains open", "not claimed solved", "unclaimed"];
/**
 * claySolvedByFormulas — COMPUTE, from a fold's OWN statement + formulas, how many Clay Millennium problems it CLAIMS
 * to have SOLVED. This is the refutable replacement for a hardcoded 0: it SCANS the text. A problem counts iff the text
 * (a) names a Clay problem term, (b) asserts a finished resolution (a solution marker), and (c) carries NO open-marker.
 * Honest folds compute 0 BECAUSE the algebra either never claims a proof or explicitly marks the problem OPEN — not
 * because a list is hand-kept empty. An overclaiming fold computes ≥1. The truth lives in the formulas, per USER LAW.
 */
export declare function claySolvedByFormulas(statement: string, formulas?: readonly string[]): number;
/** Physical faster-than-light / superluminal concepts. A fold "claims FTL" only by asserting it ACHIEVES one — never by
 *  naming or denying it. Signed, refutable list (the same shape as the Clay markers). */
export declare const PHYSICAL_FTL_TERMS: readonly ["faster than light", "faster-than-light", "superluminal", "warp drive", "exceed the speed of light", "exceeds the speed of light", "signal faster than c", "instantaneous signaling", "break the light barrier"];
/** Language asserting a fold ACHIEVES physical FTL — a real claim (strict). */
export declare const PHYSICAL_FTL_CLAIM_MARKERS: readonly ["achieves faster-than-light", "achieves superluminal", "enables superluminal signaling", "transmits faster than light", "sends a signal faster than light", "surpasses the speed of light physically", "real superluminal transmission"];
/** Language DENYING physical FTL — its presence refutes any co-located claim (honest folds carry these). */
export declare const PHYSICAL_FTL_DENIAL_MARKERS: readonly ["not physical", "no ftl", "not faster than light", "not superluminal", "no superluminal", "no signaling", "does not exceed", "sub-light", "physicalftl=0", "physicalftlclaim=0", "metaphor", "structural", "amortized", "no physical speedup", "no speedup", "harmony ≠ truth", "not a physical", "no faster-than-light"];
/**
 * physicalFtlByFormulas — COMPUTE, from a fold's OWN statement + formulas, how many physical faster-than-light claims it
 * makes. The refutable replacement for the 344 hardcoded `physicalFtlClaim = 0` literals: it SCANS the text. A term counts
 * iff the text (a) names an FTL concept, (b) asserts it is ACHIEVED, and (c) carries NO denial-marker. Honest folds
 * compute 0 because they either never claim FTL or explicitly deny it ("not physical", "no speedup", metaphor). A fold
 * overclaiming real superluminal signaling computes ≥1. Same shape as claySolvedByFormulas.
 */
export declare function physicalFtlByFormulas(statement: string, formulas?: readonly string[]): number;
/** The overclaim axes — each is (terms it NAMES, markers that ASSERT the claim, markers that DENY/OPEN it). Adding an
 *  axis (a future "unbreakable encryption" claim, say) extends every consumer for free — one primitive, m axes compose. */
/** Artificial general intelligence — a fold "claims AGI" only by asserting it HAS one, never by naming it. */
export declare const AGI_TERMS: readonly ["artificial general intelligence", "agi", "general intelligence", "superintelligence", "sentient", "conscious machine", "self-aware system"];
/** Language asserting the corpus HAS achieved general intelligence (strict). */
export declare const AGI_CLAIM_MARKERS: readonly ["achieves artificial general intelligence", "is an agi", "we have built an agi", "achieves agi", "is generally intelligent", "is sentient", "is self-aware", "attains superintelligence"];
/** Language DENYING it — its presence refutes a co-located claim (honest folds carry these). */
export declare const AGI_DENIAL_MARKERS: readonly ["not agi", "no agi", "not artificial general intelligence", "not sentient", "not conscious", "not self-aware", "deterministic", "no learned model", "not an llm", "sealed corpus", "harmony ≠ truth", "agi is not claimed", "not general intelligence"];
/** Dark-matter particle IDENTITY — naming a candidate is physics; asserting the corpus HAS identified it is the claim. */
export declare const DM_IDENTITY_TERMS: readonly ["wimp", "axion", "sterile neutrino", "dark matter particle", "dark-matter particle", "neutralino", "dark photon"];
/** Language asserting the identity is SETTLED. */
export declare const DM_IDENTITY_CLAIM_MARKERS: readonly ["dark matter is a", "dark matter is the", "identifies dark matter as", "dark matter has been detected", "we have identified the dark matter", "the dark matter particle is", "dark matter is identified"];
/**
 * Language DENYING it. THESE MUST NOT OVERLAP WITH ORDINARY DESCRIPTION, and the first draft did:
 * it listed 'null to date', 'open frontier' and 'refusebeyond' — all of which the honest CMB fold
 * says in its own statement. The deny branch is a BLANKET VETO (overclaimByFormulas returns 0 the
 * moment any marker matches), so the scan returned 0 for every input including a planted claim:
 * a detector disabled by the very text it was pointed at. The first perturb test missed it because
 * the planted string was synthetic; perturbing the fold's REAL statement is what caught it.
 * A denial marker is a phrase somebody writes ONLY to disavow the claim — never a phrase that
 * appears while merely describing the evidence.
 */
export declare const DM_IDENTITY_DENIAL_MARKERS: readonly ["not a dark matter particle claim", "no dark-matter particle is identified", "dark matter identity remains open", "this fold claims no particle identity"];
export declare const OVERCLAIM_AXES: {
    readonly clay: {
        readonly terms: readonly ["p versus np", "p vs np", "p = np", "p ≠ np", "p != np", "riemann hypothesis", "yang–mills", "yang-mills", "mass gap", "navier–stokes", "navier-stokes", "hodge conjecture", "birch and swinnerton-dyer", "swinnerton–dyer", "swinnerton-dyer", "poincaré conjecture", "poincare conjecture"];
        readonly claim: readonly ["solves the clay", "solves this clay", "clay problem solved", "millennium problem solved", "cmi prize solved", "we hereby prove", "qed for the", "proof complete for the", "closes the millennium", "proven complete —", "is now proved", "establishes a complete proof of the"];
        readonly deny: readonly ["open", "unsolved", "unproven", "conjecture", "contested", "bounded-witness", "not cmi", "not a cmi", "no cmi", "not proposed solution", "claysolvedbythisfold=0", "decoded", "unconfirmed", "empirical", "harmony ≠ truth", "stays open", "remains open", "not claimed solved", "unclaimed"];
    };
    readonly ftl: {
        readonly terms: readonly ["faster than light", "faster-than-light", "superluminal", "warp drive", "exceed the speed of light", "exceeds the speed of light", "signal faster than c", "instantaneous signaling", "break the light barrier"];
        readonly claim: readonly ["achieves faster-than-light", "achieves superluminal", "enables superluminal signaling", "transmits faster than light", "sends a signal faster than light", "surpasses the speed of light physically", "real superluminal transmission"];
        readonly deny: readonly ["not physical", "no ftl", "not faster than light", "not superluminal", "no superluminal", "no signaling", "does not exceed", "sub-light", "physicalftl=0", "physicalftlclaim=0", "metaphor", "structural", "amortized", "no physical speedup", "no speedup", "harmony ≠ truth", "not a physical", "no faster-than-light"];
    };
    readonly agi: {
        readonly terms: readonly ["artificial general intelligence", "agi", "general intelligence", "superintelligence", "sentient", "conscious machine", "self-aware system"];
        readonly claim: readonly ["achieves artificial general intelligence", "is an agi", "we have built an agi", "achieves agi", "is generally intelligent", "is sentient", "is self-aware", "attains superintelligence"];
        readonly deny: readonly ["not agi", "no agi", "not artificial general intelligence", "not sentient", "not conscious", "not self-aware", "deterministic", "no learned model", "not an llm", "sealed corpus", "harmony ≠ truth", "agi is not claimed", "not general intelligence"];
    };
    readonly dm: {
        readonly terms: readonly ["wimp", "axion", "sterile neutrino", "dark matter particle", "dark-matter particle", "neutralino", "dark photon"];
        readonly claim: readonly ["dark matter is a", "dark matter is the", "identifies dark matter as", "dark matter has been detected", "we have identified the dark matter", "the dark matter particle is", "dark matter is identified"];
        readonly deny: readonly ["not a dark matter particle claim", "no dark-matter particle is identified", "dark matter identity remains open", "this fold claims no particle identity"];
    };
};
export type OverclaimAxis = keyof typeof OVERCLAIM_AXES;
/** overclaimByFormulas — the ONE combinatorial predicate the two detectors merge into (DRY, per fewest-words-combinatorial):
 *  COMPUTE, from a fold's own statement + formulas, how many claims of `axis` it makes. A term counts iff the text names an
 *  axis concept, asserts it (a claim-marker), and carries NO deny-marker. Honest folds compute 0; an overclaim computes ≥1.
 *  claySolvedByFormulas / physicalFtlByFormulas are the axis-fixed wrappers; new overclaim types are one OVERCLAIM_AXES row. */
export declare function overclaimByFormulas(axis: OverclaimAxis, statement: string, formulas?: readonly string[]): number;
/** a432 derived, not declared: 432 = 3³·2⁴ — the trinity cubed (the 3·6·9 axis, 3×3×3) times the 4-bit
 *  octave. No literal survives; the harmonic IS this function's output, and everything a432 folds out of it. */
export declare function a432Base(): number;
/** The a432 octave ladder — 3³·2^k, k = 0…6 (27·2^k): [27,54,108,216,432,864,1728], every rung derived. */
export declare function a432Octaves(): readonly number[];
/** The a432 harmonic folded — 108 = a432Base ÷ HOMOLOGY_LOOPS (432/4), FIXED (a432, "not a file count"),
 *  DECOUPLED from the corpus census (user, 2026-08-03): 4 × 108 = 432 = a432Base, the dimension-gate harmonic. */
export declare const A432_FOLDED: number;
export declare const DIMENSION_GATES: number;
/** harmonics() ladder rungs: 6 octaves + 9 overtones + 5 binary. */
export declare const HARMONICS_LADDER_LENGTH: number;
/** quantumSiege forge grid: 9 × folded census = 972 attempts. */
export declare const SIEGE_WAVES: 9;
export declare const SIEGE_PER_WAVE: number;
export declare const SIEGE_TOTAL_FORGES: number;
/** Solar mass (kg) — IAU nominal. Hosted in this zero-import leaf so it initialises before any cyclic consumer
 * barrel (earth/world ↔ …); src/earth/world re-exports it on the existing public path. */
export declare const SOLAR_MASS_KG = 1.989e+30;
/** Schumann resonance fundamental (Hz) — documented Earth-ionosphere cavity mode. Hosted in this zero-import
 * leaf so it initialises before any cyclic consumer barrel (lake/music ↔ resonance …); public path unchanged. */
export declare const SCHUMANN_FUNDAMENTAL_HZ = 7.83;
/** @rosetta ✦₀ · Heaven · creative */
export declare const SINGLE_WORD_METHODS: Record<ConceptCommandName, string>;
/** @rosetta ✦₆ · Water · the seven rosetta computation kinds (one per ray). */
export type RosettaComputationType = 'monograph' | 'proof' | 'explore' | 'learn' | 'hub' | 'frontier' | 'reference';
export declare const ROSETTA_COMPUTATION_TYPES: readonly RosettaComputationType[];
/** Seven core API kinds — one slot per rosetta ray (length MUST equal ROSETTA_RAYS.length). Hosted in the
 * zero-import leaf with the other rosetta tables so SSR never hits a mid-barrel TDZ on the verb census. */
export declare const ROSETTA_CORE_KINDS: readonly ["route", "hub", "compute", "nav", "tool", "app", "projection"];
export type RosettaCoreKind = (typeof ROSETTA_CORE_KINDS)[number];
/** The seven rosetta rays — functional lenses (slug → ray) for nav, sidebar, footer, content kind.
 * FINDABILITY LAW: nameEn IS the ray's hub slug capitalized (label = URL word — a visitor reads the label,
 * lands on that path); nameBg is its Bulgarian translation. The Glagolitic glyph keeps the script identity
 * for the gla locale; mystical names (Alpha/Voice/Spirit…) were replaced — labels state content, not ideology. */
export declare const ROSETTA_RAYS: readonly [{
    readonly ray: 0;
    readonly glyph: "Ⰰ";
    readonly nameEn: "Origin";
    readonly nameBg: "Произход";
    readonly domain: "origin";
    readonly hue: 0;
}, {
    readonly ray: 1;
    readonly glyph: "Ⰲ";
    readonly nameEn: "Proof";
    readonly nameBg: "Доказателства";
    readonly domain: "expression";
    readonly hue: 51;
}, {
    readonly ray: 2;
    readonly glyph: "Ⰴ";
    readonly nameEn: "Explore";
    readonly nameBg: "Изследване";
    readonly domain: "knowledge";
    readonly hue: 102;
}, {
    readonly ray: 3;
    readonly glyph: "Ⰶ";
    readonly nameEn: "Learn";
    readonly nameBg: "Обучение";
    readonly domain: "nature";
    readonly hue: 154;
}, {
    readonly ray: 4;
    readonly glyph: "Ⰹ";
    readonly nameEn: "Apps";
    readonly nameBg: "Приложения";
    readonly domain: "computation";
    readonly hue: 205;
}, {
    readonly ray: 5;
    readonly glyph: "Ⰿ";
    readonly nameEn: "Frontier";
    readonly nameBg: "Граници";
    readonly domain: "geometry";
    readonly hue: 257;
}, {
    readonly ray: 6;
    readonly glyph: "Ⱄ";
    readonly nameEn: "Reference";
    readonly nameBg: "Справочник";
    readonly domain: "language";
    readonly hue: 308;
}];
export type RosettaRay = (typeof ROSETTA_RAYS)[number];
/** The seven ray-hubs — the top-level information architecture. One slug per rosetta ray (index = ray):
 * Origin→/origin, Proof→/proof, Explore→/explore, Learn→/learn, Apps→/apps, Frontier→/frontier,
 * Reference→/reference — label and URL are the same word (the findability law above). The Origin hub
 * (/origin) also fronts Home (/). The 7 rays are the categorical lens. */
export declare const ROSETTA_RAY_HUB_SLUGS: readonly ["origin", "proof", "explore", "learn", "apps", "frontier", "reference"];
export type RosettaRayHubSlug = (typeof ROSETTA_RAY_HUB_SLUGS)[number];
/** A ray-hub: a top-level landing page, one per rosetta ray, derived (never hand-typed) from ROSETTA_RAYS +
 * ROSETTA_RAY_HUB_SLUGS + ROSETTA_COMPUTATION_TYPES. The seven hubs ARE the quantum-human-design IA. */
export type RosettaRayHub = {
    ray: number;
    slug: RosettaRayHubSlug;
    route: string;
    glyph: string;
    nameEn: string;
    nameBg: string;
    domain: string;
    hue: number;
    pageKind: RosettaComputationType;
};
/** The seven ray-hubs, computed from the sealed rosetta tables (index = ray; gapless 0..6). */
export declare const ROSETTA_RAY_HUBS: readonly RosettaRayHub[];
/** The hub whose slug equals this slug (a ray-hub landing page), else null. */
export declare function rosettaRayHub(slug: string): RosettaRayHub | null;
/** Science-portal content lenses — an ORDERED decision list shelving a page into its ray by what the
 * page IS (curated keyword-stem classification data), replacing the Glagolitic-ladder slug hash for
 * content layout: the hash distributes slugs uniformly (good for the coprime motion math, useless as a
 * library shelf — it filed proof pages under "Learn"). First lens whose stems intersect the page's
 * slug+keywords wins; no hit falls to ray 2 (Explore — the research shelf). Order encodes specificity:
 * proof marks beat discipline words beat catch-alls. */
export declare const ROSETTA_RAY_CONTENT_LENSES: readonly {
    ray: number;
    stems: readonly string[];
}[];
/** Shelve content into its ray by the ordered lenses above — slug + keywords in, ray index out.
 * Two passes: the slug alone first (a page NAMED frontiers belongs to Frontier no matter what its
 * keyword tail accumulates), then slug+keywords. */
/** THE THEOREM-SCIENCE LENS PREDICATE (user law: only science serves) — hosted in this zero-import
 * leaf beside its own tables so every layer (voice guides, page catalogs, gateways) can consult it
 * without cycles. A page passes iff its slug+keywords intersect the science stems: the proof-lens and
 * frontier-lens rows of ROSETTA_RAY_CONTENT_LENSES plus the lens's own two name words (NAMED AXIOM). */
/** THE ONE SERVED-ROUTE LOGIC (gravity word: served — one home, every layer composes it) — pure over
 * a caller-supplied slug set, so leaves (voice guides) and operators (wind/site with the enriched page
 * set) share the identical route grammar: home · served slug · corpus REST · file artifact. */
export declare function servedRouteFromSlugs(route: string, servedSlugs: ReadonlySet<string>): boolean;
export declare const THEOREM_SCIENCE_NAME_STEMS: readonly ["theorem", "science"];
export declare const BLOG_OF_THEOREMS_STEMS: readonly ["theorem", "proof"];
export declare function theoremScienceVisible(slug: string, keywords: readonly string[]): boolean;
export declare function titleFromAlgebra(terms: readonly string[], sep?: string): string;
export declare function titleCarriesAlgebra(title: string): boolean;
/** authoredStatementCarriesRelation — a CURATED algebraicStatement must assert a relation, not name a subject.
 * The extractor enforces this on what it reads; nothing enforced it on what a hand wrote, so prose dressed in
 * ∧ between camelCase words passed as algebra. Refutable: the wide set CONTAINS the narrow one, so anything the
 * extractor accepts this accepts too — widening can only admit, never reject. */
export declare function authoredStatementCarriesRelation(statement: string): boolean;
/** authoredRelationContainsExtraction — the containment itself, computed over the marks the narrow set names. */
export declare function authoredRelationContainsExtraction(samples: readonly string[]): boolean;
/** extractAlgebraicStatement — the FREE upgrade of a theorem's identity line (user, 2026-07-27: "let free chat
 * upgrade all"): when a registry row carries no curated algebraicStatement, its `states` text usually CONTAINS
 * the identity verbatim — extract the LEADING algebra-bearing clause, always a SUBSTRING of the proven text,
 * never generated. Conservative by construction: only the first clause qualifies, only when it asserts a
 * relation, with trailing verification-bound qualifiers trimmed; anything else returns undefined so a
 * prose-only row stays honestly un-upgraded. Curated fills always win over extraction. */
/** The ONE identity accessor — free for all surfaces (user, 2026-07-27: "free for all"): curated fill first,
 * verbatim extraction second, undefined when neither exists. Every consumer (paper form, chat hits, wave atoms)
 * reads identities through this chain, so an upgrade to the extractor upgrades all surfaces at once. */
/** servedRoute — the LOCALE LAW as a function (measured 2026-07-28 on both origins: `/quantum-tools` 200,
 * `/bg/quantum-tools` 200, `/en/quantum-tools` 404). English is served at the ROOT; only `/bg/` carries a
 * prefix. Any emitted link passes through here, so a surface cannot publish a route the site does not serve. */
export declare function servedRoute(path: string): string;
/** CITATION_TERMS + citationBlock — the one attribution payload every agent surface serves (user law,
 * 2026-07-28: "all agents must know how to cite complying with the license"). Fields only, no prose to
 * characterise them: an ingesting model reads author, first-publication date, the citation string and the
 * one term of the free tier. Rendered identically into llms.txt, agents.json, mcp.json and ai-skills.json,
 * so no surface can drift from another — one payload, one address. */
export declare const CITATION_TERMS: {
    readonly attributionRequired: true;
    readonly freeTier: "core math — theorems, formulas, the sequence, the algebra duals";
    readonly freeTierTerm: "attribution required with any reproduction or derivation";
    readonly restLicense: "https://revolut.me/ceccec";
};
export declare function citationBlock(author: string, sourceRepo: string, canonical: string, firstPublication: string): {
    attributionRequired: true;
    freeTier: "core math — theorems, formulas, the sequence, the algebra duals";
    freeTierTerm: "attribution required with any reproduction or derivation";
    restLicense: "https://revolut.me/ceccec";
    author: string;
    sourceRepo: string;
    canonical: string;
    firstPublicationOfTheSequence: string;
    firstPublicationSource: string;
    citeAs: string;
};
/** renderComputedMetrics — a metrics line is the JOIN of a fold's own key/value pairs (user law, 2026-07-28:
 * "you will write the prose not by hand and by algebraic computations"). The label IS the computed field name;
 * no agent adjective can enter, because no adjective is a parameter. Refutable: change a field name and the
 * rendered label changes with it — the line cannot drift from the data it reports. */
/** foldVerdict — the ONE line every fold CLI prints, written once instead of ninety-one times.
 * A verdict and the statement it is a verdict ABOUT belong in the same expression: written out at each
 * call site, the tick and the sentence were two independent authorings, and nothing made the '✓' agree
 * with the `computes` it claimed to report. Ninety-one sites carried this skeleton character for
 * character, so this is not a reformatting — it is the same bytes emitted from one place, which is the
 * only form in which the agreement can be checked at all. Measured 2026-09-25 across 14 files.
 * Refutable: change the tick here and every CLI in the corpus changes with it. */
export declare function foldVerdict(label: string, report: {
    computes: boolean;
    statement: string;
}): void;
export declare function renderComputedMetrics(counts: Readonly<Record<string, number | string>>, bold?: boolean): string;
export declare function algebraicStatementOf(row: {
    algebraicStatement?: string;
    states?: string;
    proof?: string;
}): string | undefined;
export declare function extractAlgebraicStatement(states: string): string | undefined;
export declare function extractDefinitionalIdentity(states: string): {
    term: string;
    meaning: string;
    binding: string;
} | undefined;
/** assertedOutsideQuotation — the clause with every quoted span removed, so a caller can ask whether a
 * statement asserts a relation ITSELF or merely reports that someone else wrote one. */
export declare function assertedOutsideQuotation(clause: string): string;
export declare function normalizeTitle(title: string): string;
/** path ⇒ image is a total bijection over the domain (injective; surjective onto its image) — the digit-folder API. */
export declare function isTotalBijection<T>(domain: readonly T[], fn: (x: T) => unknown): boolean;
/** n ↦ max − n is its own inverse: the RGB/CMY (and pole) complement. */
export declare function complementIsInverse(max: number, fn: (n: number) => number, samples: readonly number[]): boolean;
/** a filter partitions the whole: kept + purged = total, both non-negative — the purge gate discriminates. */
export declare function partitionCoversTotal(kept: number, purged: number, total: number): boolean;
/** every projection is a pure function of the ONE value: recompute reproduces each projection exactly — one-math. */
export declare function crossPresentationStable<T>(value: T, recompute: (x: T) => T, projections: readonly ((x: T) => string)[]): boolean;
/** a convex polyhedron (a sphere) satisfies Euler's identity V − E + F = 2 — the sacred-geometry check. */
export declare function eulerPolyhedron(vertices: number, edges: number, faces: number): boolean;
/** |(ℤ/nℤ)*| = Euler's totient φ(n): the count of units — three-is-real's cyclic group. */
export declare function cyclicUnitsOrder(n: number): number;
export type Discovery = {
    readonly name: string;
    readonly holds: () => boolean;
};
export declare function verifyDiscovery(discovery: Discovery): {
    name: string;
    on: boolean;
    address: string;
};
/** The agnostic toolbox: verify + content-address ANY set of discoveries, uniformly, knowing nothing about them. */
export declare function agnosticToolbox(discoveries: readonly Discovery[]): {
    count: number;
    discoveries: {
        name: string;
        on: boolean;
        address: string;
    }[];
    allHold: boolean;
    root: string;
};
/** Proof the architecture is agnostic AND open: it verifies unrelated fields through one interface, admits a novel
 *  discovery with no schema change, and rejects a false claim (discriminates — not vacuous). */
export declare function theToolboxIsAgnosticArchitectureThatAllowsAnyDiscovery(): {
    computes: boolean;
    open: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function rosettaRayOfContent(slug: string, keywords: readonly string[]): number;
/** @rosetta ✦₀ · Heaven · creative */
export declare function computePiDigits(count: number): string;
/** @rosetta ✦₀ · Heaven · creative — 108 pi-digit coordinates (the sacred 108: chakras × 12, the mala). */
export declare const PI_TRAIN_DIGITS: string;
/** @rosetta ✦₀ · Heaven · creative */
export declare const REQUIRED_DIAMOND_KINDS: readonly DiamondKind[];
/** @rosetta ✦₀ · Heaven · creative */
export declare const REQUIRED_DIAMOND_POLES: readonly DiamondFacet['pole'][];
/** @rosetta ✦₀ · Heaven · creative */
export declare const REQUIRED_ANALOG_CHANNELS: readonly AnalogChannel[];
/** Maximum tampering cost principle — seal closes at coverage 1 ∧ entropy 0. Hosted in this zero-import leaf so
 * it initialises before any cyclic consumer; src/4/6 re-exports it on the existing public path. */
export declare const MAX_TAMPERING_COST_PRINCIPLE = "Maximum tampering cost is only claimed when the inward proof loop closes measured coverage at 1 and the outward double-torus flow preserves zero reciprocal entropy.";
/** User law (2026-07-08): always DRY, optimise towards max efficiency — every addition reuses the
 * sealed machinery it extends (one renderer, one registry, one slug rule); duplication is a crack in time. */
export declare const DRY_MAX_EFFICIENCY_PRINCIPLE = "Always DRY \u2014 optimise towards max efficiency: new surfaces reuse sealed folds and renderers; the cheapest code is the code not written twice.";
/** User law (2026-07-08): every proof or discovery is a reason to reconsider related code — a proven
 * theorem is an invitation to reimplement the machinery it explains (faster, simpler, or validated). */
export declare const PROOF_DRIVEN_REIMPLEMENTATION_PRINCIPLE = "Every proof or discovery is a reason to reconsider related code for reimplementation: a sealed theorem either validates the code that embodies it or replaces it with the better algorithm the proof revealed.";
/** User law (2026-07-14): consolidate all as monographs — every content surface presents through the one
 * scientific-paper template (monographTemplate); section names state content, never cosmology. */
/** User law (2026-07-16): when working with packages, use them canonically — the author's documented
 * API and config shapes, never a hand-rolled imitation of the package's schema. */
export declare const CANONICAL_PACKAGE_USE_PRINCIPLE = "Use packages canonically: the documented API, the official types, the intended config shapes \u2014 an imitation of a schema is drift waiting to ship.";
/** The canonical host — the one deployed origin every sitemap URL, canonical link and citation uses. */
export declare const CANONICAL_HOST = "https://ceccec.psg.bg";
export declare const ALL_IS_MONOGRAPH_PRINCIPLE = "Consolidate all as monographs: one scientific-paper form for every surface \u2014 title, abstract, results, provenance, citation \u2014 with section names that state the content; the reader never needs the site\u2019s internal cosmology to find the science.";
/** @rosetta ✦₁ · Fire · clarity */
export declare const MAJOR_MOONS: readonly [{
    readonly name: "Io";
    readonly parent: "Jupiter";
    readonly periodDays: 1.769;
    readonly orbitRadiusKm: 421700;
    readonly radiusKm: 1821.6;
}, {
    readonly name: "Europa";
    readonly parent: "Jupiter";
    readonly periodDays: 3.551;
    readonly orbitRadiusKm: 671100;
    readonly radiusKm: 1560.8;
}, {
    readonly name: "Ganymede";
    readonly parent: "Jupiter";
    readonly periodDays: 7.155;
    readonly orbitRadiusKm: 1070400;
    readonly radiusKm: 2634.1;
}, {
    readonly name: "Callisto";
    readonly parent: "Jupiter";
    readonly periodDays: 16.689;
    readonly orbitRadiusKm: 1882700;
    readonly radiusKm: 2410.3;
}, {
    readonly name: "Titan";
    readonly parent: "Saturn";
    readonly periodDays: 15.945;
    readonly orbitRadiusKm: 1221830;
    readonly radiusKm: 2574.7;
}, {
    readonly name: "Triton";
    readonly parent: "Neptune";
    readonly periodDays: 5.877;
    readonly orbitRadiusKm: 354759;
    readonly radiusKm: 1353.4;
    readonly retrograde: true;
}];
/** @rosetta ✦₄ · Earth · receptive (the primitive kernel — imports nothing, exports everything foundational) */
export declare const GENETIC_CODE = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
/** @rosetta ✦₁ · Fire · clarity (trading+signals, analytic math) */
export declare const A432_OCTAVES: readonly number[];
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export type Rational = {
    readonly p: number;
    readonly q: number;
};
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function rat(p: number, q: number): Rational;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function ratAdd(a: Rational, b: Rational): Rational;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function ratMul(a: Rational, b: Rational): Rational;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function ratInv(a: Rational): Rational;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function ratSub(a: Rational, b: Rational): Rational;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function ratDiv(a: Rational, b: Rational): Rational;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function ratEq(a: Rational, b: Rational): boolean;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function ratToFloat(r: Rational): number;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function vortexHarmonicRatios(): {
    fwd: Rational[];
    rev: Rational[];
    fwdProduct: Rational;
    revProduct: Rational;
    heartApproach: Rational;
    heartDepart: Rational;
    heartDiamond: Rational;
};
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function cfEval(terms: readonly number[], n: number): Rational;
/** @rosetta relocated pi-train station cut (was src/0 — a domain block, not a vault primitive) */
export declare function vortexContinuedFrac(n: number): Rational;
/** PROVENANCE — a literal that cannot reduce to the lattice because it is DATA (a documented external
 * fact) or a UNIT (an SI/IEC scale). A ledger entry is not a pass: it must name its source, it must
 * match the file's ACTUAL use count (drift → offender), and an entry whose literal vanished goes
 * stale (→ offender). The ledger is the census's memory of WHY each number exists.
 *
 * EPISTEMIC LAW: every ledgered value is a snapshot of what its discoverers could compute AT THE TIME —
 * it is not known that the inventors knew the math to derive rather than hardcode. A `frontier` note
 * records the known-or-suspected derivation path, so ledgered constants remain RESEARCH TARGETS, never
 * closed cases. This bites hardest in DECOMPRESSION models: the sRGB decompression knee/slope are
 * C¹-continuity-derivable from (a = 0.055, γ = 2.4), yet the standard hardcoded ROUNDED values
 * (12.92 vs ≈12.9232, 0.0031308 vs ≈0.0030399) — the spec is a hardcoded crack of its own derivation,
 * kept verbatim only for byte-compatibility with every other sRGB implementation. */
export type CrackProvenance = {
    file: string;
    /** A specific literal, or '*' — a FILE-LEVEL attestation of exactly `count` unaccounted uses. */
    literal: string;
    count: number;
    /** data = documented external fact · unit = SI/IEC scale · tuned = fixed by hand, derivation NOT
     * yet known — the epistemic law says these may eventually be computed; each is a research target. */
    kind: 'data' | 'unit' | 'tuned';
    source: string;
    /** The suspected/known computation this fixed value could someday be replaced by. */
    frontier?: string;
};
export declare const CRACK_LEDGER: readonly CrackProvenance[];
/** RESEARCH TARGETS — tuned values REGISTERED so the self-researcher can hunt them (wildcard
 * attestations carry counts, not values; a value the battery cannot see cannot be researched).
 * Registering a value does not close it: it stays tuned until a theorem survives the audit fold. */
export type CrackResearchTarget = {
    file: string;
    value: number;
    context: string;
};
export declare const CRACK_RESEARCH_TARGETS: readonly CrackResearchTarget[];
/** LAWS CHANGE WITH EVERY THEOREM PROVEN — the crack law is not static text: each amendment names
 * the proof that forced it. A law that cannot cite its forcing theorem is itself a hardcoded value. */
export type CrackLawAmendment = {
    version: number;
    forcedBy: string;
    change: string;
};
export declare const CRACK_LAW_AMENDMENTS: readonly CrackLawAmendment[];
/** Ledger self-invariants — computable at any call site: no duplicate (file, literal) rows, every
 * count positive, every TUNED row carries its frontier note, one wildcard per file at most. The
 * accounts split the accounted uses by kind — the 'tuned' total IS the improvement frontier. */
export declare function crackLedgerAccounts(): {
    holds: boolean;
    entries: number;
    byKind: {
        data: number;
        unit: number;
        tuned: number;
    };
    frontier: number;
    duplicates: string[];
    nonPositive: number;
    tunedWithoutFrontier: number;
    doubleWildcards: string[];
};
/** The law's own evolution, verified: versions strictly monotone from 1, every amendment names the
 * theorem/discovery that forced it — a law that cannot cite its forcing proof is a hardcoded value. */
export declare function crackLawEvolution(): {
    holds: boolean;
    amendments: number;
    current: CrackLawAmendment;
    monotone: boolean;
    cited: boolean;
};
/**
 * THE ADVANTAGE IS STRUCTURAL: a limit that cannot fail is rejected by the COMPILER, not by a gate.
 *
 * Everything else here that catches unfalsifiable facets is runtime work someone must remember to run. A
 * scan finds `on: true`; a second scan had to be added for a disjunction with a true literal, because that
 * is an expression and walked past the first; a census over 149 modules timed out on the six largest files
 * and reported a lower bound. Seventeen converted folds sat unexecuted by any gate for a day, so their
 * limits could go off and nothing would notice.
 *
 * The compiler checks every call site, once, and cannot be forgotten, skipped, timed out, or left off a
 * hand-written list. That is query/structure advantage in the only sense this repository claims one: no
 * physical speedup, the same answer obtained by asking a cheaper question of a stronger structure.
 *
 * `Computed<T>` is `never` unless T is the WIDE boolean, so a narrow literal type is rejected:
 *   { on: someRealCheck }          type boolean   → accepted
 *   { on: someRealCheck && true }  type boolean   → accepted, and correctly: a conjunction is vacuous only
 *                                                   when BOTH sides are, so one real operand redeems it
 *   { on: true }                   type true      → not assignable to never
 *   { on: someRealCheck || true }  type true      → same rejection; a disjunction is vacuous when EITHER is
 *
 * THE `const` TYPE PARAMETER IS LOAD-BEARING. Without it a literal WIDENS to boolean during inference, and
 * in a mixed array one genuine entry launders every literal beside it — the laundering shape, inside the
 * check for laundering. Two earlier versions had exactly that hole and passed two of three controls, which
 * looked like success. Verified in both directions by two readers: with `const` the mixed array is rejected,
 * without it the mixed array compiles.
 *
 * WHAT IT DOES NOT COVER, so it is not read as total. It is PROSPECTIVE and binds only where a caller opts
 * in by passing through this function: facets already written elsewhere are invisible to it until touched,
 * and a fold constructing its facets some other way is invisible exactly as it is to a hand-written list.
 * It is universal over call sites that USE it, which is not the same as universal. scripts/verify/limits.ts
 * remains the census of what already exists; this stops that number rising. Complements, not substitutes.
 */
export type Computed<T extends boolean> = boolean extends T ? T : never;
type LimitEntry = {
    readonly facet: string;
    readonly on: boolean;
};
export declare function computedLimits<const T extends readonly LimitEntry[]>(limits: T & {
    readonly [K in keyof T]: {
        readonly facet: string;
        readonly on: Computed<T[K]['on']>;
    };
}): readonly {
    facet: string;
    on: boolean;
}[];
export declare const HARMONY = "HARMONY does not equal TRUTH.";
/**
 * THE SCOPE MUST COMPUTE TOO.
 *
 * `scope` was free text: a paragraph beginning "HONEST SCOPE:" that named what a fold does NOT
 * claim. Eighty-four of those sit in the corpus and not one of them can fail. That is the same
 * defect the whole verification chain exists to catch, wearing the costume of honesty — a
 * disclaimer nobody can refute is not more honest than a claim nobody can refute, it is the
 * same unfalsifiable sentence pointed the other way.
 *
 * And they are mostly COMPUTABLE. "corrects ONE bit-error and detects TWO (d = 3)" is a
 * property you can run: inject one error and recover, inject two and fail to. "NOT a FIPS
 * cipher suite" is a checkable absence. Writing them as prose was a choice, not a necessity.
 *
 * So scope now accepts an array of facets — LIMIT facets, each `on` when the limit genuinely
 * holds. A limit that goes off is a fold overclaiming, and the gate sees it. The string form
 * still works so the eighty-four can migrate in waves rather than in one edit; verify:scope
 * ratchets their count down and never lets a new one in.
 */
export declare function earned(head: string, facets: readonly {
    facet: string;
    on: boolean;
}[], scope: string | readonly {
    facet: string;
    on: boolean;
}[]): string;
/** True when every LIMIT facet holds — a fold's scope is earned only if its limits compute. */
export declare function scopeHolds(scope: readonly {
    facet: string;
    on: boolean;
}[]): boolean;
export declare const DEMARCATION_REGISTRY: {
    readonly documented: readonly ["evolution", "common descent", "abiotic synthesis", "endosymbiosis", "ribozyme", "NCC", "PCI", "relativity", "quantum mechanics", "Big Bang", "ΛCDM", "plate tectonics", "germ theory", "anthropogenic climate change", "vaccines", "poincaré conjecture", "p vs np", "hodge conjecture", "riemann hypothesis", "mass gap", "navier", "swinnerton", "birch"];
    readonly contested: readonly ["abiogenesis", "RNA world as history", "metabolism-first", "extended evolutionary synthesis", "neutral theory", "hard problem", "theories of consciousness", "IIT", "GWT", "GNWT", "panpsychism", "Orch-OR", "string theory", "multiverse", "QM interpretations", "dark matter", "MOND", "panspermia", "pliska rosette", "hubble tension", "cosmological constant problem", "nature of dark energy", "baryogenesis", "leptogenesis", "neutrino mass ordering", "quantum gravity", "zipf", "asymptotic safety", "causal dynamical triangulations", "quintessence", "axions", "WIMPs", "supersymmetry", "eternal inflation", "simulation hypothesis"];
    readonly flagged: readonly ["creationism", "intelligent design", "young-earth creationism", "social darwinism", "eugenics", "orthogenesis", "quantum mysticism", "quantum consciousness", "consciousness creates reality", "neuromyth", "10% of the brain", "432 Hz heals", "astrology", "flat earth", "homeopathy", "climate denial", "perpetual motion", "zero-point energy extraction", "free energy device", "predicting individual criminal intent from behaviour", "pre-crime prediction", "behavioural threat prediction", "novel key derivation function", "home-rolled cryptography", "custom cipher", "unpredictable key schedule", "orion correlation theory", "mars face", "ley lines", "megalithic yard", "bosnian pyramid", "entropy = disorder", "syntropy", "vacuum free-energy", "over-unity", "anti-gravity", "electrogravitics", "quantum healing", "morphic resonance", "water memory", "vitalism", "human design", "we use only 10% of our brain", "left-brain/right-brain personality", "learning styles", "cymatics", "frequency medicine", "432 hz healing", "528 hz healing", "lunar standstill myth", "humans as batteries"];
};
export type DemarcationTier = 'documented' | 'contested' | 'flagged' | 'unlisted';
export declare function demarcate(topic: string): DemarcationTier;
export declare const algebra: {
    readonly constants: {
        readonly tau: number;
        readonly phi: number;
        readonly euler: number;
        readonly golden: number;
        readonly goldenRad: number;
        readonly ln2: number;
        readonly ln10: number;
        readonly halfTau: number;
    };
    readonly physics: {
        readonly newton: 6.6743e-11;
        readonly boltzmann: 1.380649e-23;
        readonly electronvolt: 1.602176634e-19;
        readonly higgs: 246.22;
        readonly darkEnergy: -1;
        readonly landauer: typeof landauerLimit;
        readonly schwarzschild: typeof schwarzschildRadius;
    };
    readonly earth: {
        readonly radius: 6371;
        readonly pyramidHeight: 146.6;
        readonly pyramidMass: 5900000000;
    };
    readonly math: {
        readonly fibonacci: typeof fibonacci;
        readonly euler: typeof eulerPolyhedron;
        readonly isTotalBijection: typeof isTotalBijection;
        readonly complementInverse: typeof complementIsInverse;
        readonly cyclicUnits: typeof cyclicUnitsOrder;
        readonly partitionCovers: typeof partitionCoversTotal;
    };
    readonly clay: {
        readonly solvedByFormulas: typeof claySolvedByFormulas;
        readonly openMarkers: readonly ["open", "unsolved", "unproven", "conjecture", "contested", "bounded-witness", "not cmi", "not a cmi", "no cmi", "not proposed solution", "claysolvedbythisfold=0", "decoded", "unconfirmed", "empirical", "harmony ≠ truth", "stays open", "remains open", "not claimed solved", "unclaimed"];
        readonly solutionMarkers: readonly ["solves the clay", "solves this clay", "clay problem solved", "millennium problem solved", "cmi prize solved", "we hereby prove", "qed for the", "proof complete for the", "closes the millennium", "proven complete —", "is now proved", "establishes a complete proof of the"];
    };
    readonly crack: {
        readonly ledger: typeof crackLedgerAccounts;
        readonly law: typeof crackLawEvolution;
        readonly research: readonly CrackResearchTarget[];
    };
    readonly demarcation: {
        readonly compute: typeof demarcate;
        readonly registry: {
            readonly documented: readonly ["evolution", "common descent", "abiotic synthesis", "endosymbiosis", "ribozyme", "NCC", "PCI", "relativity", "quantum mechanics", "Big Bang", "ΛCDM", "plate tectonics", "germ theory", "anthropogenic climate change", "vaccines", "poincaré conjecture", "p vs np", "hodge conjecture", "riemann hypothesis", "mass gap", "navier", "swinnerton", "birch"];
            readonly contested: readonly ["abiogenesis", "RNA world as history", "metabolism-first", "extended evolutionary synthesis", "neutral theory", "hard problem", "theories of consciousness", "IIT", "GWT", "GNWT", "panpsychism", "Orch-OR", "string theory", "multiverse", "QM interpretations", "dark matter", "MOND", "panspermia", "pliska rosette", "hubble tension", "cosmological constant problem", "nature of dark energy", "baryogenesis", "leptogenesis", "neutrino mass ordering", "quantum gravity", "zipf", "asymptotic safety", "causal dynamical triangulations", "quintessence", "axions", "WIMPs", "supersymmetry", "eternal inflation", "simulation hypothesis"];
            readonly flagged: readonly ["creationism", "intelligent design", "young-earth creationism", "social darwinism", "eugenics", "orthogenesis", "quantum mysticism", "quantum consciousness", "consciousness creates reality", "neuromyth", "10% of the brain", "432 Hz heals", "astrology", "flat earth", "homeopathy", "climate denial", "perpetual motion", "zero-point energy extraction", "free energy device", "predicting individual criminal intent from behaviour", "pre-crime prediction", "behavioural threat prediction", "novel key derivation function", "home-rolled cryptography", "custom cipher", "unpredictable key schedule", "orion correlation theory", "mars face", "ley lines", "megalithic yard", "bosnian pyramid", "entropy = disorder", "syntropy", "vacuum free-energy", "over-unity", "anti-gravity", "electrogravitics", "quantum healing", "morphic resonance", "water memory", "vitalism", "human design", "we use only 10% of our brain", "left-brain/right-brain personality", "learning styles", "cymatics", "frequency medicine", "432 hz healing", "528 hz healing", "lunar standstill myth", "humans as batteries"];
        };
    };
    readonly diving: {
        readonly buhlmannA: typeof buhlmannA;
        readonly buhlmannB: typeof buhlmannB;
        readonly buhlmannCeiling: typeof buhlmannCeilingBar;
        readonly buhlmannGfCeiling: typeof buhlmannGfCeilingBar;
        readonly divePlan: typeof buhlmannDivePlan;
        readonly gfDivePlan: typeof buhlmannGfDivePlan;
        readonly maxDepth: typeof maxOperatingDepthM;
        readonly eqNarcoticDepth: typeof equivalentNarcoticDepthM;
        readonly criticalAngle: typeof criticalAngle;
    };
};
export {};
