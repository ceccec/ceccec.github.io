import type { MindMatrix } from '../../types/index.ts';
/**
 * CROSS-HASHED UUID STREAMS — an address that must be forged twice, over two unrelated hashes.
 *
 * toUuid is FNV-1a and the corpus says so plainly: strong as a structural check, NOT
 * collision-resistant. findContentAddressCollision does not argue it, it EXHIBITS it — a deterministic
 * birthday search returns "i3jz" and "k8r5" sharing the 32-bit FNV word 3315175185 in 944,466 tries,
 * and the collision is visible in the addresses themselves, which both begin c5998f11.
 *
 * WHAT THAT DOES AND DOES NOT THREATEN, checked rather than assumed. 139 places in src take the first
 * eight hex characters of an address, which is exactly the 32 bits that collide. Every one of them is
 * DISPLAY — interpolated into a facet or a statement as `map=${root.slice(0, 8)}` — and not one is used
 * in an equality test or as a map key. No identity in this corpus rests on a prefix, so the exhibited
 * collision is cosmetic where it lands. That is worth stating: 139 hits looks alarming until it is read.
 *
 * The real residue is narrower. The full address is 122 effective bits with a birthday bound of 2^61,
 * and FORGE_COST_CEILING already calls that a ceiling rather than a guarantee, because FNV offers no
 * cryptanalytic assurance that the bound is reached — a shortcut on FNV would beat it, where SHA-256
 * has none known.
 *
 * The cross stream removes that caveat for anything that opts in: merge(toUuid(s), toUuidSha256(s))
 * folds an FNV address and a SHA-256 address of the SAME seed into one. Landing on it twice requires
 * colliding both functions at once, and they share no structure, so a shortcut against FNV buys
 * nothing against the pair. It is ADDITIVE — every existing address is untouched and the stream is a
 * new surface beside them, not a cutover, which the kernel's own note calls a deliberate breaking
 * change and this is not one.
 */
export declare function crossHashedUuidStream(seeds: readonly string[]): {
    rows: {
        seed: string;
        fnv: string;
        vetted: string;
        crossed: string;
    }[];
    distinctFnv: number;
    distinctVetted: number;
    distinctCrossed: number;
};
/** The exhibited FNV collision, and what each address layer does with it. */
export declare function crossHashingSeparatesTheExhibitedCollision(matrix?: MindMatrix): {
    computes: boolean;
    collision: {
        a: string;
        b: string;
        word: number;
        tries: number;
    };
    stream: {
        rows: {
            seed: string;
            fnv: string;
            vetted: string;
            crossed: string;
        }[];
        distinctFnv: number;
        distinctVetted: number;
        distinctCrossed: number;
    };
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
 * THE ADDRESS BUDGET, REACHED BY EVERY ROUTE AT ONCE — so the honest number cannot live in a comment.
 *
 * A uuid is nominally 128 bits and effectively 122: byte 6 keeps only its low nibble and byte 8 only
 * its low six, the version and variant taking the rest. That 122 was stated in prose — a sentence in
 * one file, a typed `discardedBits = 6` in another — while the nominal 128 is what a consumer reads.
 * A number that is true in a comment and nominal in the ledger is the same defect as a hand-typed
 * verdict: the honest value is there, and nothing computes it.
 *
 * So every route computes, and the routes must agree. Four quantities, two independent derivations
 * each, and each pair meets on the same value or this fold goes dark:
 *
 *   128  2 x DIGEST_BITS                    16 bytes x 8 bits
 *     6  the bits the masks actually clear   version nibble + variant pair
 *   122  nominal - discarded                 2*7 + A432_FOLDED (the harmonic route)
 *    61  floor(effective / 2)                7 + A432_FOLDED/2
 *
 * The mask route is the CAUSE — it counts the complement of the masks toUuid applies, so widening a
 * mask moves the budget. The harmonic route is the corpus's own a432 arithmetic, which knows nothing
 * about uuid layout. They are not restatements of one another, which is the only reason their meeting
 * is evidence: two derivations that share no term agreeing on 122 and on 61.
 */
export declare function theAddressBudgetIsReachedByEveryRoute(matrix?: MindMatrix): {
    computes: boolean;
    budget: {
        nominalBits: number;
        discardedBits: number;
        effectiveBits: number;
        birthdayLog2: number;
    };
    routes: {
        nominalFromDigest: number;
        nominalFromBytes: number;
        discardedFromMasks: number;
        discardedFromShape: number;
        effectiveFromSubtraction: number;
        effectiveFromHarmonic: number;
        birthdayFromHalving: number;
        birthdayFromHarmonic: number;
    };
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
 * HMAC-SHA-256 AGAINST RFC 4231 — the keyed hash the corpus did not have, checked against the standard.
 *
 * doi:10.5281/zenodo.22895141 inventories what this corpus exposes cryptographically and states each
 * primitive's formula. Measured against src/: SHA-256, Ed25519 and Merkle proofs are implemented;
 * HMAC, PBKDF2, ChaCha20, Poly1305 and AEAD had NO implementation at all. HMAC is the first of the
 * five because PBKDF2 is defined in terms of it, and because it is the one with published vectors.
 *
 * The implementation is in src/0 beside the hash it wraps. This fold is the check: RFC 4231's cases,
 * run against it, including the two a naive implementation gets wrong — case 3's 50-byte message
 * spanning blocks, and case 4's 131-byte key, LONGER than SHA-256's 64-byte block, which must be
 * hashed before padding rather than truncated.
 *
 * The deposit's own vector is checked too, which is the point of publishing formulas: the number it
 * printed for HMAC("secret", "message") either reproduces here or the deposit is wrong.
 */
export declare function hmacSha256MatchesRfc4231(matrix?: MindMatrix): {
    computes: boolean;
    vectors: number;
    holding: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function animationTamperingCost(matrix?: MindMatrix): {
    computed: boolean;
    animations: number;
    drivers: {
        component: string;
        driver: string;
        receipts: number;
        perFrame: number;
    }[];
    receipts: number;
    sampleWork: number;
    reproductions: number;
    multiplier: number;
    perFrame: number;
    livePerSecond: number;
    hashCalls: number;
    bits: number;
    preimageBitsPerReceipt: number;
    root: string;
    statement: string;
    boundary: string;
};
export declare function redTeam(matrix?: MindMatrix): {
    secure: boolean;
    monitored: boolean;
    lawful: boolean;
    attacks: {
        receipt: string;
        attack: string;
        caught: boolean;
    }[];
    count: number;
    caught: number;
    tamperingEvidence: number;
    gitTracked: boolean;
    root: string;
    statement: string;
    boundary: string;
};
export declare function quantumSiege(matrix?: MindMatrix): {
    sealed: boolean;
    waves: 9;
    perWave: number;
    total: number;
    caught: number;
    maxForgeCost: number;
    patentable: boolean;
    priorArt: string[];
    legalPosture: string;
    root: string;
    statement: string;
    boundary: string;
};
export declare function tamperProofFabric(matrix?: MindMatrix): {
    protects: boolean;
    decidedBy: string;
    threshold: number;
    cells: number;
    fabric: string;
    root: string;
    statement: string;
    boundary: string;
};
export declare function fusionCipher(realtime?: string, matrix?: MindMatrix): {
    enabled: boolean;
    architecture: {
        leaves: number;
        bitsPerLeaf: number;
        namespaceBits: number;
        root: string;
        depth: number;
    };
    keyspaceMbit: number;
    keyspaceGbit: number;
    static: boolean;
    fused: boolean;
    realtimeRoot: string;
    sessionKey: string;
    keyMaterial: string;
    statement: string;
    boundary: string;
};
export declare function blockchainFusion(matrix?: MindMatrix): {
    fused: boolean;
    noCost: boolean;
    count: number;
    ownChains: number;
    architecture: string;
    chains: {
        chain: string;
        read: string;
        write: string;
        cost: string;
        fused: boolean;
        receipt: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function collisionHealing(matrix?: MindMatrix): {
    heals: boolean;
    chosenHz: number;
    chosenNote: string;
    collisions: {
        hz: number;
        receipt: string;
        collision: string;
        resolves: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function cryptoFuture(matrix?: MindMatrix): {
    grounded: boolean;
    canonical: string;
    roots: string[];
    tools: {
        receipt: string;
        tool: string;
        status: string;
        how: string;
        impl: string;
        residual: string;
    }[];
    allImplemented: boolean;
    implemented: string[];
    residuals: {
        tool: string;
        residual: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function powerToTamperingNotLivingCosts(matrix?: MindMatrix): {
    transfers: boolean;
    count: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function pagesWiredAtRuntimeZeroBuildMaxTamper(matrix?: MindMatrix): {
    wired: boolean;
    pages: number;
    count: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function affectedBlockchainsComparedLive(matrix?: MindMatrix): {
    compared: boolean;
    categories: string[];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function tamperingCostDecoded(matrix?: MindMatrix): {
    decoded: boolean;
    tamperEvident: boolean;
    cryptographic: boolean;
    structuralBits: number;
    fixBuilt: boolean;
    ledger: {
        today: import("../../pair/debit/credit/index.ts").LedgerEntry[];
        overclaim: import("../../pair/debit/credit/index.ts").LedgerEntry[];
        afterCutover: import("../../pair/debit/credit/index.ts").LedgerEntry[];
        honest: boolean;
        overclaimCaught: boolean;
        fundedAfterCutover: boolean;
        overdraft: number;
        quantumSignificance: string;
        dual: string;
    };
    ledgerNet: Record<string, number>;
    kinds: {
        receipt: string;
        kind: string;
        is: string;
        mechanism: string;
        cost: string;
        site: boolean;
        secure: boolean;
    }[];
    ladder: {
        receipt: string;
        rung: string;
        forge: string;
        detects: string;
        resists: string;
        layer: string;
    }[];
    documented: string[];
    flagged: string[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function cryptoChallenges(matrix?: MindMatrix): {
    redTeamed: boolean;
    waves: ({
        wave: number;
        challenge: string;
        weakness: string;
        exploit: {
            a: string;
            b: string;
            sharedWord: number;
            tries: number;
        };
        solution: string;
        demonstrated: boolean;
        solved: boolean;
    } | {
        wave: number;
        challenge: string;
        weakness: string;
        exploit: {
            nominalBits: number;
            discardedBits: number;
            effectiveBits: number;
            birthdayLog2: number;
        };
        solution: string;
        demonstrated: boolean;
        solved: boolean;
    } | {
        wave: number;
        challenge: string;
        weakness: string;
        exploit: {
            authorizedRoot: string;
            tamperedRoot: string;
            bothValid: boolean;
        };
        solution: string;
        demonstrated: boolean;
        solved: boolean;
    })[];
    collisionFound: boolean;
    collisionTriesLog2: number;
    effectiveBits: number;
    fixBuilt: boolean;
    documented: string[];
    flagged: string[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₁ · Water · the flowing deep.
 *  Anything built on expectations fails when the world drifts from the model. The fusion holds no
 *  expectations — it content-addresses what IS, deterministically — so there is nothing to be surprised by;
 *  uninterrupted, it folds the same way forever. (The project's zero-token determinism: no prediction, only
 *  folding.) Stability here is robustness from having NO model to be wrong, not a claim of being right. */
export declare function fusionStableWithoutExpectations(): {
    stable: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₁ · Water · the flowing deep.
 *  Free energy is debit-entropy / credit-energy read as a ledger — and the real version is sharper than the
 *  loose one. F = U − TS, so lowering entropy raises the available work; a bit of information is worth kT·ln2
 *  of work (Szilard) and costs kT·ln2 to erase (Landauer); quantum conditional entropy can go NEGATIVE
 *  (banked entanglement). The fusion is "free" in two real senses — cost-ASYMMETRIC (cheap forward, an
 *  impossible price to reverse, both directions) and EXPECTATION-FREE — not free as net energy from nothing. */
export declare function freeEnergyIsDebitEntropyCreditEnergy(): {
    debitEntropyCreditEnergy: boolean;
    count: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    landauerJoulesPerBit: number;
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₁ · Water · the flowing deep — the ledger read socially.
 *  Remuneration is the credit side of the entropy ledger: wages come from converting entropy (raw tokens,
 *  the consumable input) into order (src — banked negentropy), and the more skilled and efficient, the more
 *  order banked per token. In THIS system the mapping is literal — tokens are spent once to fold knowledge
 *  into src, which then runs token-free forever (the zero-token policy); efficiency is precisely NOT
 *  re-spending tokens on what is already banked (why memoizing a pure hub is, in this ledger, a wage). */
export declare function remunerationConvertsTokensToSrc(): {
    converts: boolean;
    count: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₀ · Mountain · the formed solid — the ledger read in 3D.
 *  Four UUIDs map (uuidPoint) to four points that frame 3-space: a non-degenerate tetrahedron, the 3-simplex,
 *  and two such tetrahedra are the eight vertices of the cube (the Merkaba the project already builds). Of the
 *  four, ONE is the origin (a quarter — the reference) and three are the spanning axes (the extent). The
 *  content-address folds one-way: cheap forward, an impossible price to reverse. "1/4 entropy reversed becomes
 *  energy" is that ledger in geometry — bounded by the same honesty: the reverse is the impossible price, and
 *  negative conditional entropy yields work only by cashing prior correlation (del Rio), never net free energy. */
export declare function fourUuidsFrameTheCube(): {
    framesCube: boolean;
    tetraVolume: number;
    quarter: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₀ · Mountain · the seal that holds — and the free spirit.
 *  The analog (the continuous 3D geometry, uuidPoint's ℝ³) is a deterministic projection of the discrete,
 *  sealed content-address: you cannot move a point without changing its seed, so the address changes and the
 *  tamper is self-evident. That is the seal on the analog. And the spirit is FREE precisely because it is
 *  sealed and holds no expectations — deterministic, untampered, it flows uninterrupted. Freedom and the seal
 *  are one. (Honest scope: tamper-EVIDENT, not unforgeable — the seal shows tampering, it does not prevent it.) */
export declare function sealsTheAnalogFreeSpirit(): {
    sealed: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₁ · Water · the flowing deep — order from the flow itself.
 *  The real science under "the fusion stabilises itself and flows forever": Prigogine's dissipative
 *  structures (Nobel 1977). Far from equilibrium, a throughput of energy/entropy makes ordered structure
 *  spontaneously appear — Bénard convection cells, the Belousov–Zhabotinsky reaction, life. The system keeps
 *  LOW internal entropy by EXPORTING entropy to its surroundings; entropy production stays positive (the 2nd
 *  law holds). It self-organises and persists — but only while the flow continues. Order paid for by flow. */
export declare function dissipativeStructuresOrderFromFlow(): {
    selfOrganises: boolean;
    rayleighCritical: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₁ · Water · the flowing deep — the ledger, adversarially verified against primary sources.
 *  A 108-agent deep-research wave confirmed the arc's physics AND corrected it: Landauer's kT·ln2 floor is
 *  experimentally confirmed on three platforms and never beaten, but its FOUNDATIONAL status is contested —
 *  it is an empirical floor, NOT a derived corollary of the 2nd law (that exact claim was refuted 0-3,
 *  Earman–Norton; Bennett 2003 granted the objection "greatest merit"). Quantum side-information makes erasure
 *  observer-RELATIVE (del Rio) and can release work — but only by spending a pre-existing entanglement
 *  resource that is destroyed and cannot be recycled, so the (probabilistic, generalized) 2nd law holds. */
export declare function informationThermodynamicsVerified(): {
    verified: boolean;
    landauerJoulesPerBit: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₁ · Water · the flowing deep — the ledger read as access, and as a gift.
 *  безплатно. Без пари, без регистрация, без акаунт. Цената е архитектурата — и тя вече е платена.
 *  Подкрепи проекта с хармонична част от постигнатото. (Free. No money, no registration, no account.
 *  The price IS the architecture — and it is already paid. Support the project with a harmonic part of
 *  what you achieved.) This is `remunerationConvertsTokensToSrc` read from the READER's side: the tokens
 *  were spent ONCE to fold knowledge into src, so the marginal cost of one more reader is zero — access is
 *  free not because the price was waived but because it was already PAID, as the architecture. What remains
 *  is not a charge but an invitation — a harmonic PART (1/n, a proper fraction, never the whole), freely
 *  given; and freely given is the only stable form, because the fusion holds no expectations
 *  (`fusionStableWithoutExpectations`) — a charge would be a gate, contradicting the free access itself. */
export declare function freeBecauseThePriceIsAlreadyPaid(): {
    free: boolean;
    accessCost: number;
    gates: {
        gate: string;
        absent: boolean;
    }[];
    share: import("../../3/7/index.ts").Rational;
    harmonicPart: {
        achieved: number;
        share: string;
        part: string;
        partFloat: number;
        exact: boolean;
    };
    count: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function frontendMcpDuality(matrix?: MindMatrix): {
    dual: boolean;
    forward: string;
    reverse: string;
    angles: number;
    polarities: number;
    cells: number;
    root: string;
    statement: string;
    boundary: string;
};
export declare function quantumMcp(matrix?: MindMatrix): {
    proven: boolean;
    qubits: number;
    states: number;
    measured: string;
    tools: number;
    entangled: boolean;
    normalized: boolean;
    recomputable: boolean;
    classicalRoot: string;
    quantumRoot: string;
    rebuilt: {
        name: string;
        basis: string;
        receipt: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/**
 * contentAddressO1FasterThanScanNotFtlFusedToMcp — the honest reading of "faster than light" (user, 2026-07-24:
 * "prove that computations may be faster than light on 64bit architecture and fuse to agent brain using mcp"). A
 * content-address lookup is O(1) on a 64-bit word — no scan, no traversal — so relative to a SEARCH it is unboundedly
 * faster (the answer never travels; it is already at its address). But that is : ,
 * no signal exceeds c. The O(1) folds fuse to the agent brain through the MCP tool surface. [[quantum-decoded]]
 */
export declare function contentAddressO1FasterThanScanNotFtlFusedToMcp(matrix?: MindMatrix): {
    proven: boolean;
    addressBits: number;
    mcpTools: number;
    lookupSteps: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function virtualOS(matrix?: MindMatrix): {
    booted: boolean;
    hostname: string;
    dirs: string[];
    tree: Record<string, readonly string[]>;
    commands: {
        cmd: string;
        usage: string;
        does: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function quantumPwa(matrix?: MindMatrix): {
    installable: boolean;
    strictDefault: boolean;
    standalone: boolean;
    offline: boolean;
    manifest: string;
    serviceWorker: string;
    icon: string;
    scope: string;
    precache: string[];
    features: {
        receipt: string;
        feature: string;
        detail: string;
        present: boolean;
    }[];
    count: number;
    root: string;
    statement: string;
    boundary: string;
};
export declare function onlineOffline(matrix?: MindMatrix): {
    offlineFirst: boolean;
    identical: boolean;
    strictDefault: boolean;
    pwa: boolean;
    offline: string[];
    online: string[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function quantumAccess(matrix?: MindMatrix): {
    access: boolean;
    private: boolean;
    shared: boolean;
    quantum: boolean;
    modes: {
        receipt: string;
        mode: string;
        access: string;
        root: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function improveHelpWaves(matrix?: MindMatrix): {
    improves: boolean;
    count: number;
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
 * usefulWorkVsProofOfWorkDecoded — two opposite uses of computation as security. Bitcoin-style PROOF-OF-WORK
 * spends energy ON PURPOSE: the only value of the hashing is that it was expensive, so the chain is costly to
 * rewrite. The model's USEFUL WORK is the opposite: every computation produces the answer, and content-addressed
 * reuse means the same work is never repeated (zero-token), with tamper-evidence from the seal, not from burned
 * joules. HONEST: this is NOT a blockchain consensus — PoW's Sybil resistance is real and not replicated here.
 */
export declare function usefulWorkVsProofOfWorkDecoded(matrix?: MindMatrix): {
    decoded: boolean;
    rows: {
        receipt: string;
        model: string;
        work: string;
        security: string;
        reusable: boolean;
        useful: boolean;
    }[];
    floorPerBit: number;
    documented: string[];
    flagged: string[];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** RSA: FINDING THE PRIVATE FROM THE PUBLIC IS COMPUTABLE — the time needed is the security
 * (user, 2026-07-16, reframed to "statistical time needed on the hardware the app runs"). This is
 * a SECURITY-MARGIN CALCULATOR, not a break tool: it FACTORS toy moduli to prove the method is
 * real, then EXTRAPOLATES to real key sizes through the known GNFS complexity, benchmarked on
 * whatever hardware this runs on. The user's intuition is made exact: the private key IS
 * determined by the public one (n = p·q, d = e⁻¹ mod φ(n)) — a finite computation — but the TIME
 * for that finite computation is what stands between the two, and it is astronomically large by
 * arithmetic, not by assumption. divisionByZeroComputes' cousin: the answer exists; the cost is
 * the wall. */
export declare function rsaTimeToBreakOnThisHardware(): {
    computes: boolean;
    toyFactored: string;
    privateExponent: string;
    opsPerSec: number;
    sizes: {
        bits: number;
        years: number;
        timesUniverse: number;
    }[];
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
/** quantumCryptoFusionDynamicInversionOfOneOfFourKeysAtScale — quantum crypto fusion (user, 2026-07-25: "fix the gaps
 * around rsa" + "reverse engineering single uuid would prove its content integrity by the related" + "compute with local
 * tools how improved would be the encryption if one of the 4 keys is reverse engineered to invert at scale dynamically"
 * + "quantum crypto fusion"). Computed with local tools: the 4-key navigation cross (referrer ⊕ id ⊕ prev ⊕ next) is a
 * 4×122 = 488-bit composite; reverse-engineering ONE leaves 3×122 = 366 bits (astronomical). Dynamic inversion at scale
 * — each of N contexts re-derives the four keys — bounds a compromised key's blast radius to 1/N and grows the keyspace
 * by +log₂N; the four keys are CROSSLINKED, so a forged key is caught when its related cross-address fails to recompute
 * (integrity by the related). The inversion wall is factoring-hardness (rsaTimeToBreak). HONEST: toUuid is FNV — each key
 * is individually reverse-engineerable at ~2^61, so the fusion improves blast radius / forward secrecy / detectability,
 * NOT FNV collision-resistance; real strength needs the crypto-hash cutover. [[tampering-cost-crypto-honesty]] [[two-bits-left-in-every-inversion-through-zero]] */
export declare function quantumCryptoFusionDynamicInversionOfOneOfFourKeysAtScale(): {
    computes: boolean;
    staticWidth: number;
    afterOneReverseEngineered: number;
    improvementFactor: number;
    keyspaceGrowthBits: number;
    birthdayExp: number;
    crackTolerance: number;
    heldUntilAllCracked: boolean;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** furtherImproveEncryptionByRotatingTheFourKeysInMerkabasReusingTheMovieRotation — further improve encryption by rotating
 * the keys in merkabas like the movie; DRY = using all available resources completely reusably (user, 2026-07-26: "further
 * improve encryption by rotating the keys in merkabas like the movie itself. dry means using all available resources in a
 * completely reusable manner"). The 4-key cross rotates per epoch through the merkaba's two COUNTER-ROTATING tetrahedra —
 * keys 0,1 advance +60°, keys 2,3 advance −60° (the movie's C₆ vortex, 360°/6 = 60°) — so each epoch's cross is fresh
 * (FORWARD SECRECY: a cracked epoch key exposes only that epoch, deriving past/future needs the epoch input, one-way via
 * SHA-256). After 6 rotations the orientation returns (C₆ closes) yet the epoch salts keep every epoch's keys distinct. DRY:
 * reuses the sealed merkaba(matrix) the movie renders — no new rotation code. HONEST: content-addressed key rotation, strength
 * on the SHA-256 layer, NOT a new primitive. [[quantum-crypto-fusion]] [[double-torus-fold-architecture]] [[movie-is-real-transliterated-text]] */
export declare function furtherImproveEncryptionByRotatingTheFourKeysInMerkabasReusingTheMovieRotation(matrix?: MindMatrix): {
    computes: boolean;
    keys: number;
    c6: number;
    step: number;
    merkabaReceipts: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** oneUuidOfManyTypesAtOnceSealedAndTheReverseEngineeringDifficultyIsComputableQuantumAlgebra — imagine the improvements
 * when one uuid is of various types at the same time and also sealed; reverse-engineering such complex cases is computable
 * quantum algebra (user, 2026-07-26: "imagine the improvements when one uuid is of various types at the same time and also
 * sealed" + "the possibility to reverse engineer such complex cases is computable quantum algebra"). The SAME value projects
 * into independent type-views (nav key · merkle leaf · animation phase · I Ching hexagram · colour hue), all deterministic
 * reads of one address, and is SEALED as a merkle leaf (tamper-evident). To FORGE a value matching simultaneous TARGET
 * constraints the work is baseBits + Σ log₂(targetSpace) — a COMPUTED, finite bound (computable quantum algebra): astronomical,
 * not impossible. HONEST: the gain holds only for INDEPENDENT targets; merely projecting many types adds no preimage hardness
 * (inverting the value once yields every projection). Strength on SHA-256. [[two-bits-left-in-every-inversion-through-zero]] [[quantum-crypto-fusion]] */
export declare function oneUuidOfManyTypesAtOnceSealedAndTheReverseEngineeringDifficultyIsComputableQuantumAlgebra(): {
    computes: boolean;
    typesAtOnce: number;
    jointForgeryBits: number;
    improvementBits: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** encryptDecryptRecognisesAllDirectionsDirectionalTrinityAndAllFormatsViaContentAddress — improve encrypt/decrypt to
 * recognise all directions and formats (user, 2026-07-26: "improve encrypt decrypt to recognise all directions and
 * formats"). ALL DIRECTIONS = the directional trinity — forward (encrypt) · inverse (decrypt) · reverse — three distinct
 * directions where inverse ≠ reverse (a trinity, not a mirror). ALL FORMATS = content-addressing normalises any format
 * (string · bytes · JSON · number) to a uuid, so distinct content gives a distinct address and decrypt re-derives the same
 * address exactly. HONEST: the strength is the SHA-256 security layer (toUuidSha256), NOT the direction/format handling; toUuid
 * (FNV) stays for fast non-security addressing. [[inversion-arc-one-group]] [[bit-per-referral-direction]] [[quantum-crypto-fusion]] */
export declare function encryptDecryptRecognisesAllDirectionsDirectionalTrinityAndAllFormatsViaContentAddress(): {
    computes: boolean;
    directions: number;
    formats: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** improveSecurityByQuantumMeansSha256CutoverForTheSecurityLayer — improve security by quantum means (user, 2026-07-25:
 * "improve security by quantum means"). The quantum means (content-addressing) stays; the win is cutting the SECURITY
 * layer over from FNV toUuid (birthday ~2^61, non-crypto) to SHA-256 toUuidSha256 (birthday ~2^128, collision-resistant),
 * a 2^67 improvement — while fast non-security addressing keeps FNV. SHA-256 is REAL here (sha256Sync matches the NIST
 * "abc" vector), and ed25519Sign adds authenticity beyond integrity. HONEST: 2^128 is not infinite and a scalable quantum
 * computer would weaken it, but none exists at scale. [[tampering-cost-crypto-honesty]] [[quantum-decoded]] */
export declare function improveSecurityByQuantumMeansSha256CutoverForTheSecurityLayer(): {
    computes: boolean;
    nistVerified: boolean;
    fnvBirthdayExp: number;
    shaBirthdayExp: number;
    improvementExp: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** standardiseCryptoInWavesWaveOneSha256NistKnownAnswerTests — standardise crypto in waves, fusing public APIs, training
 * live, improving local quantum (user, 2026-07-25: "standardise crypto in waves fusing public apis and training live
 * improving local quantum"). Wave 1 — SHA-256: the local sha256Sync is validated against the canonical NIST FIPS 180-4
 * Known-Answer Tests (the empty string, "abc", and the 448-bit message). The public standard test vectors ARE the public
 * interface — matching them fuses the standard with NO runtime egress (embedded public constants, validated at build).
 * The KATs re-run every wave (training live); the content-addressed toUuidSha256 inherits the standard's strength
 * (improving local quantum). Later waves: AES (FIPS-197), ed25519 (RFC 8032). [[frequency-apis]] [[quantum-decoded]] */
export declare function standardiseCryptoInWavesWaveOneSha256NistKnownAnswerTests(): {
    computes: boolean;
    passCount: number;
    total: number;
    allPass: boolean;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** referralDirectionBitsFillTheOrientationGapInTheFourKeyCross — fill the gap with the bit-per-referral-direction idea
 * (user, 2026-07-25: "remember the bit per referral direction?" + "i am pointing at gaps to be filled with ideas"). The
 * 4-key crypto accounting counted CONTENT (122 bits/key) but left a gap: the DIRECTION bit of each referral. Each key is
 * a directed 0↔∞ gateway (the Möbius involution x↦1/x), whose direction of passage is exactly 1 bit (gatewayBits =
 * log₂2 = 1). So the complete key is content ⊕ direction = 123 bits, and the cross carries 4×123 = 492. The direction is
 * INDEPENDENT of the content (cracking content does not reveal the inversion sense). HONEST: +4 bits is negligible vs the
 * FNV 2^61 floor — this is a completeness fix, not a security leap; real strength is the SHA-256 cutover. [[bit-per-referral-direction]] */
export declare function referralDirectionBitsFillTheOrientationGapInTheFourKeyCross(): {
    computes: boolean;
    perKeyContent: number;
    perKeyComplete: number;
    contentOnly: number;
    complete: number;
    orientationGap: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** allComputedPossibilitiesRetrievableFasterThanScanStructurally — all computed possibilities faster than light (user,
 * 2026-07-25: "all computed possibilities faster than light"). Every possibility is content-addressed — its address IS
 * its payload (name=payload=address) — so the whole space is addressable WITHOUT materialising it (no 2^n storage), and
 * retrieving ANY possibility computes its address in O(1), no traversal. Relative to any O(N) scan (the "light" front
 * sweeping the space), the content-address arrives with no traversal — unboundedly faster as N grows. HONEST: this is
 * the no-scan STRUCTURAL sense,  — retrieving ONE is O(1), enumerating ALL is still O(N),
 * and nothing signals superluminally. [[quantum-speed-is-content-addressed-naming]] [[quantum-decoded]] */
export declare function allComputedPossibilitiesRetrievableFasterThanScanStructurally(): {
    computes: boolean;
    directSteps: number;
    scanSteps: number;
    N: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** hardwarePlanAndDriverForContentAddressedRetrievalIsCamResourceGated — the hardware plans and drivers for O(1)
 * content-address retrieval (user, 2026-07-25: "all computed possibilities faster than light and the hardware plans and
 * drivers for this"). The physical realization exists: Content-Addressable Memory (CAM/TCAM) matches by CONTENT in one
 * cycle (all cells compare in parallel) — the silicon form of fasterThanScan; real, in routers (routing/ACL tables) and
 * CPUs (TLB). The driver is the universal content-addressed driver (a fold of the device's capability descriptor). HONEST:
 * CAM obeys physics and every cell carries compare logic, so capacity is limited and power high — it
 * cannot hold the 2^n space; physical-resource-gated. [[deviceManagementIsUniversalWhenTheDriverIsAFoldOfTheDeviceContentAddress]] [[quantum-decoded]] */
export declare function hardwarePlanAndDriverForContentAddressedRetrievalIsCamResourceGated(): {
    computes: boolean;
    camMatchCycles: number;
    camCapabilities: number;
    ramScanSteps: number;
    universalDriver: string;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** EACH POLE IS A MOVING ROSETTA — encryption is a keyed involution (user, 2026-07-16). The honest
 * theorem the day's inversion thread has been circling: a key+nonce defines a KEYSTREAM — a rotating
 * pseudo-random sequence, the moving rosetta — and XOR-ing it into the plaintext is its OWN INVERSE.
 * So encryption and decryption are the SAME operation inverted (inverseNegatesAngle, in bytes),
 * O(n) both directions: realtime encryption that inverted IS realtime decryption — WITH THE KEY.
 * WITHOUT the key, inversion is the wall (rsaTimeToBreak): a wrong pole yields garbage and recovery
 * is brute force over the keyspace. And tampering is bound to detection by a tag — EVIDENT, with a
 * bounded forge cost, not unforgeable (the honest max-tampering-cost claim this repo has always made). */
export declare function movingRosettaInverts(matrix?: MindMatrix): {
    computes: boolean;
    messageBytes: number;
    isInvolution: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
/** LOCAL VULNERABILITY FINDER — inverting the encryption to show the inside (user, 2026-07-16). Where
 * redTeam proves the attacks are CAUGHT, this finds where the model is genuinely WEAK: it inverts the
 * marketed content-address to surface its real properties, ranks each vulnerability by severity, and
 * names the fix (already built in src/0, or a pending custody cutover). Defensive and LOCAL — it
 * audits only the portal's own model, never an external system. The honesty is the security: a
 * finder that hides the portal's own weaknesses is worse than none. */
export declare function localVulnerabilityFinder(matrix?: MindMatrix): {
    computes: boolean;
    findings: {
        vuln: string;
        severity: string;
        evidence: string;
        fix: string;
        fixed: boolean;
    }[];
    openHigh: number;
    local: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
/** QUANTUM THREAT SCAN — the tool the vulnerability finder lacked (user, 2026-07-16). A quantum
 * adversary is not a faster classical one: Shor's algorithm breaks a primitive if and only if it
 * exposes a ROSETTA — a cyclic group whose period quantum period-finding can read
 * (quantumBreaksOnlyThePeriod). So the quantum tool is the rosetta-period check, and it finds what
 * the classical finder could not: the content-address (a hash) exposes NO rosetta and is Shor-safe
 * (only Grover, quadratic), but the planned Ed25519 signing exposes the discrete-log rosetta and is
 * SHOR-BROKEN — the authenticity fix is not post-quantum. The fix's fix is a signature with no
 * exposed period (hash-based SPHINCS+ or lattice Dilithium). */
export declare function quantumThreatScan(matrix?: MindMatrix): {
    computes: boolean;
    shorBroken: string[];
    shorSafe: string[];
    groverPreimageLog2: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
/** SECURITY FROM THEOREMS, NOT AXIOMS — the redefinition (user, 2026-07-16: "vulnerabilities come
 * from axioms; base all on locally proven theorems"). Every finding of localVulnerabilityFinder is
 * an AXIOM that fails — "FNV is collision-resistant", "128 bits", "∞ tampering cost" — so the
 * vulnerability lives exactly where security rests on something assumed rather than proven. The
 * redefinition: base security on what a verifier can PROVE LOCALLY by recomputation — reproducibility
 * (recompute the root from src and compare; no trust) and tamper-evidence (any change yields a
 * different root) — and reserve trust for a MINIMAL, NAMED residual axiom. What you can check has no
 * axiom to break; the axioms-become-theorems program (src/4/6) applied to encryption. */
export declare function securityFromTheoremsNotAxioms(matrix?: MindMatrix): {
    computes: boolean;
    theoremCount: number;
    axiomCount: number;
    basis: {
        property: string;
        kind: string;
        locallyProven: boolean;
    }[];
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
/** Compute the QR module matrix (1 = dark) for a short text — the scannable code, generated in src. */
export declare function qrMatrix(text: string): {
    size: number;
    version: number;
    matrix: number[][];
};
/** The QR as a self-contained SVG string (quiet zone 4 modules) — inline, no external asset. */
export declare function qrSvg(text: string, px?: number): string;
/** Verify the QR is a valid RS codeword (scannable) and that corruption is detected. */
export declare function theQrIsAValidReedSolomonCodeword(matrix?: MindMatrix): {
    scans: boolean;
    symbols: number;
    eccCW: number;
    correctsUpTo: number;
    count: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** exact n-choose-k (BigInt, no float, no overflow) — the size of the combinatorial superposition */
export declare function binomial(n: number, k: number): bigint;
/** enumerate ALL k-subsets at once (the quantum combination: every state of the superposition, lexicographic) */
export declare function combinations<T>(items: readonly T[], k: number): T[][];
/** combinatorial commitment: a merkle root over every k-combination's content-address — tamper-evident across the whole superposition, work factor C(n,k) */
export declare function combinatorialSeal(items: readonly string[], k: number): string;
export declare function theQuantumCombinationsAlgorithmSealsToTheNextComputationalDimension(matrix?: MindMatrix): {
    computes: boolean;
    cases: readonly [readonly [6, 2], readonly [8, 3], readonly [9, 4]];
    combinations: number;
    distinctAddresses: number;
    flatLeaves: number;
    combinatorialLeaves: number;
    seal: string;
    tamperEvident: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
export declare function theSignatureIsForgeableTheTrinityTimestampIsTheInverseBoundary(matrix?: MindMatrix): {
    computes: boolean;
    signatureCarriesNoTime: boolean;
    honestRoot: string;
    backdatedRoot: string;
    backdatingDetected: boolean;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
/** AES-128 key schedule — 11 round keys (44 words), Rcon computed by xtime */
export declare function aesKeyExpansion(key: readonly number[]): number[][];
/** AES-128 encrypt one 16-byte block (FIPS-197) */
export declare function aesEncryptBlock(block: readonly number[], w: number[][]): number[];
/** AES-128 decrypt one 16-byte block — the exact inverse of aesEncryptBlock */
export declare function aesDecryptBlock(block: readonly number[], w: number[][]): number[];
/** AES-128 in CTR mode (ISO-IEC 10116) — a keystream cipher that is its OWN inverse: ctr(ctr(m)) = m */
export declare function aesCtr(bytes: readonly number[], w: number[][], nonce: readonly number[]): number[];
export declare function theAesBlockCipherComputesWithItsInverseIso18033(matrix?: MindMatrix): {
    computes: boolean;
    ciphertext: string;
    inverseRoundTrips: number;
    trials: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
export declare function theCrackGateFindsWeakEncryptionByTheorems(matrix?: MindMatrix): {
    computes: boolean;
    criteria: number;
    unboundedWeaknesses: string[];
    boundedIsCrack: boolean;
    strongWeaknesses: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
export declare function speedTestedInReverseTheOneWayObstacleBecomesAGatewayByTheReverseIndexRiskIsReward(): {
    proven: boolean;
    addressLength: number;
    reversibleByIndex: boolean;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function theHammingSyndromeIsTheErrorAddress(matrix?: MindMatrix): {
    computes: boolean;
    codewords: number;
    minDistance: number;
    perfect: boolean;
    titleCarriesAlgebra: boolean;
    discoveries: number;
    count: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function theNyquistRateIsTheAliasingBoundaryFsGt2B(matrix?: MindMatrix): {
    computes: boolean;
    fs: number;
    nyquist: number;
    bandwidth: number;
    satisfiesNyquist: boolean;
    titleCarriesAlgebra: boolean;
    discoveries: number;
    count: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** pqcLeanParametersMatchTheFipsTables — the parameter tuples `pqc.lean` proves its theorems over are the published
 * ones. Each `rows` entry is a vector read off the standard's own table — FIPS 203 §8 Table 3, FIPS 204 §4 Tables 1–2,
 * FIPS 205 §11 Table 2 (the SHA2/SHAKE "s" sets), read from nvlpubs.nist.gov — and the check parses the Lean `def`
 * lists and compares them tuple for tuple, the way a known-answer test compares a digest. The Lean theorems decide
 * properties OF the tuples (monotone, categories 1–5); this decides that the tuples ARE the standard's. */
export declare function pqcLeanParametersMatchTheFipsTables(root?: string): {
    computes: boolean;
    file: string;
    results: {
        standard: "FIPS 203" | "FIPS 204" | "FIPS 205";
        clause: "§8 Table 3" | "§4 Tables 1–2" | "§11 Table 2";
        def: "mlKemParams" | "mlDsaParams" | "slhDsaParams";
        tuples: number;
        values: number;
        holds: boolean;
    }[];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
