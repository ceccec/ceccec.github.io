import type { DigitFolderReport, DigitMath, MindMatrix } from '../../types/index.ts';
import { type StatusBadgeKind } from '../../0/index.ts';
import { methodNameFromFolderTail } from '../../9/1/index.ts';
import { type EightFoldScience } from '../../8/2/index.ts';
import { type RosettaComputationType } from '../../water/digit/index.ts';
export { ICHING_NUMBERS } from '../../0/index.ts';
/** The brand hue as CSS: 432 % 360 written out as calc(432 − ⌊432/360⌋·360) — every number canonical (ICHING_NUMBERS),
 *  no mod() needed; the value is A432_HUE, qpu's textbook_coil_green 432 % 360. */
export declare function a432HueCss(): string;
export declare function foldedCensus(unfolded: number, matrix?: MindMatrix): {
    clean: boolean;
    unfolded: number;
    euler: -2;
    genus: number;
    betti: (4 | 1)[];
    folded: number;
    delta: -2;
    fold: boolean;
    root: string;
    statement: string;
    boundary: string;
};
/** Documented harmonic rungs — a count off this ladder opens the harmonic gate. */
export declare const DOCUMENTED_HARMONICS: readonly [9, number, number, number, 43, 64, 108, number, 216, 432, number];
/** Agent task label under genus-2 χ=−2: `${folded}/${unfolded}` (e.g. 108/110, 43/45). */
export declare function harmonicFoldLabel(unfolded: number, matrix?: MindMatrix): string;
/** When the live count is itself the harmonic (no surface inflation), label as n/n. */
export declare function harmonicSelfLabel(n: number): string;
export type HarmonicMathProof = {
    task: string;
    label: string;
    expr: string;
    computed: number;
    expected: number;
    on: boolean;
    receipt: string;
};
/** Recompute every harmonic count with explicit arithmetic at call time — no prose assertions. */
export declare function harmonicCountsProvenByMath(matrix?: MindMatrix): {
    proven: boolean;
    proofs: HarmonicMathProof[];
    labels: {
        readonly pages: `${number}/${number}`;
        readonly census: `${number}/${number}`;
        readonly commands: string;
        readonly references: `${number}/${number}`;
        readonly locales: `${number}/${number}`;
        readonly rosetta: "6×7/7×6";
    };
    count: number;
    root: string;
    statement: string;
    boundary: string;
};
/** Movie seeds from proven harmonic math — every proof becomes a plasma stream token and copy cue. */
export declare function harmonicMathMovieSeeds(matrix?: MindMatrix): {
    proven: boolean;
    movieText: string;
    streams: {
        uuid: string;
        label: string;
        expr: string;
        expected: number;
        hueSeed: number;
    }[];
    count: number;
    root: string;
    statement: string;
    boundary: string;
};
/** Gate: every proof is wired into movie seeds and copy text at call time. */
export declare function harmonicMathFlowsInMovie(matrix?: MindMatrix): {
    flows: boolean;
    proven: boolean;
    proofCount: number;
    streamCount: number;
    movieText: string;
    root: string;
    statement: string;
    boundary: string;
};
export declare function digitFolders(matrix?: MindMatrix): DigitFolderReport;
export declare function digitFolderMath(matrix?: MindMatrix): {
    fused: boolean;
    base: number;
    sequence: number[];
    digits: {
        order: number;
        digit: number;
        folder: string;
        reverse: number;
        complement: number;
        inverse: number;
        invertible: boolean;
        inverseProductIsOne: boolean;
        selfInverse: boolean;
        overflows: boolean;
        harmonic: number;
        digitalRoot: number;
        ninesComplement: number;
        sumsToTen: boolean;
        doublingNext: number;
        inFlow: boolean;
        isCross: boolean;
        selfPaired: boolean;
        fusion: string;
        bidirectional: boolean;
        receipt: string;
    }[];
    lookup: {
        [k: string]: {
            order: number;
            digit: number;
            folder: string;
            reverse: number;
            complement: number;
            inverse: number;
            invertible: boolean;
            inverseProductIsOne: boolean;
            selfInverse: boolean;
            overflows: boolean;
            harmonic: number;
            digitalRoot: number;
            ninesComplement: number;
            sumsToTen: boolean;
            doublingNext: number;
            inFlow: boolean;
            isCross: boolean;
            selfPaired: boolean;
            fusion: string;
            bidirectional: boolean;
            receipt: string;
        };
    };
    voidFolder: {
        order: number;
        digit: number;
        folder: string;
        reverse: number;
        complement: number;
        inverse: number;
        invertible: boolean;
        inverseProductIsOne: boolean;
        selfInverse: boolean;
        overflows: boolean;
        harmonic: number;
        digitalRoot: number;
        ninesComplement: number;
        sumsToTen: boolean;
        doublingNext: number;
        inFlow: boolean;
        isCross: boolean;
        selfPaired: boolean;
        fusion: string;
        bidirectional: boolean;
        receipt: string;
    };
    root: string;
    statement: string;
    boundary: string;
};
export declare function digitFoldersComputeUiIsTheRest(matrix?: MindMatrix): {
    holds: boolean;
    rule: string;
    isDigit: (name: string) => boolean;
    classify: (folderName: string) => "compute" | "ui";
    computeRoot: string;
    compute: string[];
    ui: string[];
    sample: {
        name: string;
        role: "compute" | "ui";
        expected: "compute" | "ui";
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function digitFoldersHoldOnlyQuantumMath(matrix?: MindMatrix): {
    holds: boolean;
    kindOfCode: (folderSegment: string) => "quantum-math" | "word-code";
    direction: string;
    checks: {
        receipt: string;
        check: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function digitFoldersAreTheApi(matrix?: MindMatrix): {
    isApi: boolean;
    endpoints: {
        route: string;
        method: string;
        response: string;
        digit: number;
    }[];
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
export declare function digitFoldersDoMath(matrix?: MindMatrix): DigitMath;
export declare function treeStackRotationCollapse(matrix?: MindMatrix): {
    holds: boolean;
    floors: number;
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
export declare function folderLaw(): {
    word: string;
    digit: string;
    stems: string[];
    forbiddenFolderNames: "index"[];
    folderIsIndex: boolean;
    schema: "src/[science]/[action]";
    indexFiles: string[];
    computedFolders: string[];
    roots: string[];
    outsidePageTree: string[];
    pairedLogicFolders: string[];
    kindPurity: {
        splitRoot: string;
        law: string;
    };
    compression: {
        limit: number;
        fileSize: number;
        law: string;
    };
    barrelImports: {
        indexFile: string;
        strictTrees: string[];
        fix: string;
        promptHeader: string;
        why: {
            deep: string;
            lineage: string;
            render: string;
            extension: string;
        };
        noExtensions: boolean;
        foldersOnly: boolean;
        noExceptions: boolean;
        codeExtensions: string[];
        fixExtension: string;
    };
    harmonicFractions: {
        foldKernel: string[];
        analogEdge: string[];
        why: {
            decimal: string;
            analog: string;
            irrational: string;
        };
    };
    componentClosure: {
        limit: number;
        composedExcluded: boolean;
        math: string;
        why: {
            count: string;
            shadcn: string;
        };
    };
    ratchetsBlock: boolean;
    rootAllowlist: {
        dirs: string[];
        files: string[];
        filePrefixes: string[];
    };
    strict: {
        eightFold: number;
        maxRecursion: number;
        navFromRoots: boolean;
        subfolderDropdown: boolean;
        methodWordsAreFolders: boolean;
        fewerWordsDryer: boolean;
        oneWord: boolean;
        routesFromTree: boolean;
        why: {
            eightFold: string;
            nav: string;
            methodWords: string;
            fewerWords: string;
            oneWord: string;
            routesFromTree: string;
            maxRecursion: string;
        };
    };
    displayDual: {
        schema: "src/[science]/[action]";
        sciencesAreEightFold: boolean;
        eightFoldSciences: ("earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven")[];
        logicMount: string;
        targetLogicMount: string;
        uiMount: string;
        maxRecursion: number;
        law: string;
        mask: {
            science: string;
            model: string;
            action: string;
            fanout: string;
        };
        methodNameFromFolderTail: typeof methodNameFromFolderTail;
    };
    vitepressIndex: {
        automount: boolean;
        law: string;
        registry: string;
        consumes: string[];
    };
    why: {
        name: string;
        forbiddenFolderName: string;
        folderIsIndex: string;
        contents: string;
        outsideSrc: string;
        kindPurity: string;
        digitImportsWord: string;
    };
    statement: string;
    boundary: string;
};
/** Sealed mind logic tails — one index per row; dry rename dissolves mind/ prefix to logicTarget. */
export declare const MIND_LOGIC_INDEX_TAILS: readonly ["earth", "earth/architecture", "earth/civilisation", "earth/governance", "earth/nature", "earth/world", "earth/iching", "earth/life", "fire/diamonds", "fire/features", "fire/li", "fire/physics", "fire/plasma/ball", "water/cosmos", "water/crypto", "water/digit", "water/encryption", "wind/fusion", "wind/language", "learning", "wind/site", "wind/ui", "mountain/gates", "mountain/geometry", "mountain/og", "mountain/seals", "mountain/source", "mountain/topology", "lake/clean", "lake/ledger", "lake/media", "lake/music", "lake/stats", "lake/widgets", "thunder/commands", "thunder/decode", "thunder/movie", "thunder/trading", "thunder/verify", "thunder/waves", "heaven/atoms", "heaven/compute", "heaven/essence", "heaven/laws", "heaven/balance", "heaven/core", "heaven/site"];
/** Eight global sciences — architectural planes only (no divination vocabulary). */
export declare const EIGHT_SCIENCE_PLANES: Readonly<Record<EightFoldScience, string>>;
/** Directed quantum channel between two sciences — order-sensitive foldPair from src/0. */
export declare function scienceInteractionChannel(from: EightFoldScience, to: EightFoldScience): {
    from: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
    to: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
    forward: string;
    reverse: string;
    bidirectional: boolean;
    merged: string;
    orderSensitive: boolean;
};
/** 8×8 cross-product — 64 interaction cells, the complete science coupling sealed by merkleFold. */
export declare function eightSciencesInteractionMatrix(): {
    sciences: 8;
    cellCount: number;
    complete: boolean;
    distinctForwards: number;
    injective: boolean;
    root: string;
    cells: {
        from: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
        to: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
        forward: string;
        reverse: string;
        bidirectional: boolean;
        merged: string;
        orderSensitive: boolean;
    }[];
};
/** Completion law — 64 cells · 110 unfolded · 108 folded · 432 gates; quantum math only. */
export declare function eightSciencesQuantumComplete(matrix?: MindMatrix): {
    sealed: boolean;
    interaction: {
        sciences: 8;
        cellCount: number;
        complete: boolean;
        distinctForwards: number;
        injective: boolean;
        root: string;
        cells: {
            from: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
            to: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
            forward: string;
            reverse: string;
            bidirectional: boolean;
            merged: string;
            orderSensitive: boolean;
        }[];
    };
    unfolded: number;
    folded: number;
    gates: number;
    bands: number[];
    byScience: Record<"earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven", number>;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function scienceModelActionMask(matrix?: MindMatrix): {
    sealed: boolean;
    schema: "src/[science]/[action]";
    renderMask: string;
    sciences: {
        science: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
        plane: string;
        modules: ("earth" | "earth/world" | "earth/nature" | "earth/architecture" | "earth/civilisation" | "earth/governance" | "earth/iching" | "earth/life" | "fire/diamonds" | "fire/features" | "fire/li" | "fire/physics" | "fire/plasma/ball" | "water/cosmos" | "water/crypto" | "water/digit" | "water/encryption" | "wind/fusion" | "wind/language" | "learning" | "wind/site" | "wind/ui" | "mountain/gates" | "mountain/geometry" | "mountain/og" | "mountain/seals" | "mountain/source" | "mountain/topology" | "lake/clean" | "lake/ledger" | "lake/media" | "lake/music" | "lake/stats" | "lake/widgets" | "thunder/commands" | "thunder/decode" | "thunder/movie" | "thunder/trading" | "thunder/verify" | "thunder/waves" | "heaven/atoms" | "heaven/compute" | "heaven/essence" | "heaven/laws" | "heaven/balance" | "heaven/core" | "heaven/site")[];
        receipt: string;
    }[];
    rows: readonly import("../../pair/enforcement/gates/computational/index.ts").ScienceModelActionMaskRow[];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function dryRenameScienceModelActionTable(matrix?: MindMatrix): {
    renames: {
        from: string;
        to: string;
        display: string;
        route: string;
    }[];
    sealed: boolean;
    schema: "src/[science]/[action]";
    renderMask: string;
    sciences: {
        science: "earth" | "fire" | "water" | "wind" | "mountain" | "lake" | "thunder" | "heaven";
        plane: string;
        modules: ("earth" | "earth/world" | "earth/nature" | "earth/architecture" | "earth/civilisation" | "earth/governance" | "earth/iching" | "earth/life" | "fire/diamonds" | "fire/features" | "fire/li" | "fire/physics" | "fire/plasma/ball" | "water/cosmos" | "water/crypto" | "water/digit" | "water/encryption" | "wind/fusion" | "wind/language" | "learning" | "wind/site" | "wind/ui" | "mountain/gates" | "mountain/geometry" | "mountain/og" | "mountain/seals" | "mountain/source" | "mountain/topology" | "lake/clean" | "lake/ledger" | "lake/media" | "lake/music" | "lake/stats" | "lake/widgets" | "thunder/commands" | "thunder/decode" | "thunder/movie" | "thunder/trading" | "thunder/verify" | "thunder/waves" | "heaven/atoms" | "heaven/compute" | "heaven/essence" | "heaven/laws" | "heaven/balance" | "heaven/core" | "heaven/site")[];
        receipt: string;
    }[];
    rows: readonly import("../../pair/enforcement/gates/computational/index.ts").ScienceModelActionMaskRow[];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function routesAndNavFromFolderTree(matrix?: MindMatrix): {
    lawful: boolean;
    realized: boolean;
    rules: {
        receipt: string;
        rule: string;
        why: string;
    }[];
    gap: {
        receipt: string;
        violation: string;
        fix: string;
    }[];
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
export declare function folderLawWordDigitIndexSkill(matrix?: MindMatrix): {
    lawful: boolean;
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
export declare function noSiteFolderVitepressPages(matrix?: MindMatrix): {
    gone: boolean;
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
/** Browser-safe root: bare `process` is undefined under the dev-client shim. */
/**
 * Count the dynamic route mounts actually present. Segment-matched exclusions, NOT
 * substring: this repository is named "ceccec.github.io", which contains ".git", so a
 * substring test excludes every path in the tree and the walk never recurses.
 */
export declare function countRouteMounts(): number;
export declare function quantumConfigurableFoldersDisappear(matrix?: MindMatrix): {
    fitsInFile: boolean;
    computedPages: number;
    computable: number;
    routeFiles: number;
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
export declare function dualitiesMeetInCrossFolders(matrix?: MindMatrix): {
    meet: boolean;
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
export declare function cross(matrix?: MindMatrix): {
    declared: boolean;
    limit: number;
    fan: number;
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
export declare function noise(matrix?: MindMatrix): {
    collapses: boolean;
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
export declare function book(matrix?: MindMatrix): {
    indexed: boolean;
    fan: number;
    baguaDepth4096: number;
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
export declare function name(matrix?: MindMatrix): {
    decodable: boolean;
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
export declare function solve(matrix?: MindMatrix): {
    acts: boolean;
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
export declare function dash(matrix?: MindMatrix): {
    operator: boolean;
    forward3: number;
    dual3: number;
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
export declare function payload(matrix?: MindMatrix): {
    needed: boolean;
    free: boolean;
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
export declare function folder64SealsProductionElseDevelopment(matrix?: MindMatrix): {
    discriminates: boolean;
    productionCount: number;
    folderCount: number;
    folders: {
        folder: string;
        sealed: number;
        production: boolean;
        status: string;
        receipt: string;
    }[];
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
export declare function quantumCachePairInPairedFolders(matrix?: MindMatrix): {
    paired: boolean;
    folders: string[];
    edge: string;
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
export declare function splittingLogicPairedFoldersDevSpeed(matrix?: MindMatrix): {
    speeds: boolean;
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
export declare function flowerFruitTreeOfLifeDecodes(matrix?: MindMatrix): {
    decodes: boolean;
    count: number;
    facets: {
        receipt: string;
        facet: string;
        on: any;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function everyFolderIsAPluginOneIndexServesAll(matrix?: MindMatrix): {
    wired: boolean;
    folders: number;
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
export declare function everyToolSkillCommandIsItsFolder(matrix?: MindMatrix): {
    foldered: boolean;
    commandCount: number;
    skillCount: number;
    toolCount: number;
    count: number;
    folders: {
        kind: string;
        name: string;
        folder: any;
        lawful: boolean;
        receipt: string;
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
export declare function iChingFusionCompletesFolders(matrix?: MindMatrix): {
    completed: boolean;
    placedCount: number;
    cells: number;
    trigramsCovered: number;
    count: number;
    placed: {
        hexagram: number;
        trigram: number;
        cell: readonly [number, number, number];
        receipt: string;
        kind: string;
        name: string;
        folder: any;
        lawful: boolean;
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
export type TrinityLeg = 'cross' | 'fold' | 'weave';
export type RosettaIChingTrinityPlacement = {
    kind: 'command' | 'skill' | 'tool';
    name: string;
    folder: string;
    hexagram: number;
    trigram: number;
    cell: readonly [number, number, number];
    ray: number;
    rayGlyph: string;
    computationType: RosettaComputationType;
    trinity: TrinityLeg;
    route: string;
    receipt: string;
};
export declare function rosettaIChingTrinityPlacesAllTools(matrix?: MindMatrix): {
    fused: boolean;
    placedCount: number;
    raysCovered: number;
    trinityLegs: number;
    items: RosettaIChingTrinityPlacement[];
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
/** Hub / learn / explore destinations that passed Rosetta·I Ching·trinity placement. */
export declare function placedHubRoutes(matrix?: MindMatrix): readonly RosettaIChingTrinityPlacement[];
/** Lookup placement for a route slug — null when fusion fails (experimental). */
export declare function placementForRoute(route: string, matrix?: MindMatrix): RosettaIChingTrinityPlacement | null;
export declare function eachFileUnder64kFolderIsWidget(matrix?: MindMatrix): {
    lawful: boolean;
    fileCeiling: number;
    lineLimit: number;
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
export declare function treeOfLifeSephirotFolders(matrix?: MindMatrix): {
    rooted: boolean;
    sephirot: string[];
    trinities: {
        triad: string;
        sephirot: string[];
    }[];
    pillars: {
        mercy: string[];
        severity: string[];
        equilibrium: string[];
    };
    role: Record<string, string>;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₀ · Heaven · creative */
export declare function ichingTokens(): {
    light: [string, string][];
    aliases: [string, string][];
    dark: [string, string][];
};
/** @rosetta ✦₀ · Heaven · creative */
export declare function ichingTokensCss(): string;
/** @rosetta ✦₀ · Heaven · creative */
export declare function scanCssForHardcoded(css: string): string[];
/** @rosetta ✦₀ · Heaven · creative */
export declare function scanVueForHardcoded(vue: string): string[];
/** Status badge kinds — re-export from src/0 (cycle-free leaf). Badges use --status-* only. */
export { STATUS_BADGE_KINDS, type StatusBadgeKind } from '../../0/index.ts';
/** Map coverage / boolean / keyword → status kind for UiBadge. */
export declare function statusBadgeKind(input: boolean | 'covered' | 'partial' | 'gap' | 'ready' | 'ok' | 'warn' | 'error' | 'refused' | 'ci' | 'open' | 'closed' | string): StatusBadgeKind;
/** Reusable status→CSS-var surface for panels/UX (sibling-safe): fill · fg · soft + BEM class. */
export declare function statusBadgeTokens(kind?: StatusBadgeKind): {
    kind: StatusBadgeKind;
    fill: string;
    fg: string;
    soft: string;
    className: string;
    kinds: readonly ["ready", "ok", "gap", "warn", "partial", "error", "refused", "ci"];
};
/** Full palette table — every kind’s CSS vars (light/dark resolved by theme tokens.css). */
export declare function statusBadgePalette(): {
    kind: StatusBadgeKind;
    fill: string;
    fg: string;
    soft: string;
    className: string;
    kinds: readonly ["ready", "ok", "gap", "warn", "partial", "error", "refused", "ci"];
}[];
/** @rosetta ✦₀ · Heaven · creative */
export declare function cssIsIChingComputed(matrix?: {
    root: string;
}): {
    holds: boolean;
    noHardcoded: boolean;
    offenders: string[];
    tokenCount: number;
    vortexOnGrid: boolean;
    brandFromA432: boolean;
    wheelHues: boolean;
    complete: boolean;
    darkLifts: boolean;
    statusKinds: boolean;
    statusModeFlip: boolean;
    canonical: (0 | 2 | 16 | 9 | 5 | 4 | 7 | 1 | 8 | 3 | 6 | 360 | 27 | 54 | 64 | 100 | 108 | 216 | 432 | 864)[];
    root: string;
    statement: string;
    boundary: string;
};
/** CSS surface math — every token relation and scan gate recomputed at call time. */
export declare function cssMathProvenByMath(matrix?: MindMatrix): {
    proven: boolean;
    proofs: {
        task: string;
        expr: string;
        computed: number;
        expected: number;
        on: boolean;
        receipt: string;
    }[];
    count: number;
    offenders: string[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function displayDualDebtReceipt(matrix?: MindMatrix, missingComponentNames?: readonly string[]): {
    waiver: {
        on: boolean;
        missingCount: number;
        sample: string[];
    };
    declared: number;
    missing: string[];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    count: number;
    root: string;
    statement: string;
    boundary: string;
};
/** GOVERNANCE CONSTANTS ARE THEOREMS (user, 2026-07-16: "replace all hardcoded logic like 2579 with
 * theorems — literally; if they don't exist, find and claim"). Every gate threshold is DERIVED from a
 * named structure, computed here, not typed. The flagship claim: THE LINE CEILING IS THE 18th
 * FIBONACCI NUMBER — F(18) = 2584 = fibonacci(18), the golden-recurrence bound the compression law
 * ratchets against; the bare 2579 it replaced was a hand-set prime with no derivation. The others
 * each fall out of the same discipline: powers of two, the census recurrence, the bāguà. */
export declare function governanceConstantsAreTheorems(matrix?: MindMatrix): {
    allDerive: boolean;
    lineCeiling: number;
    constants: {
        name: string;
        value: number;
        theorem: string;
        derives: boolean;
    }[];
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** THE CROWD THAT CARRIES SIGNAL IS THE CODE (user, 2026-07-16: "consider code as crowd; code crowd
 * management; automate development"). Two crowds, sorted by the data-processing inequality. A HUMAN
 * crowd profiled by birth-time carries zero signal, and no transform recovers it — if I(trait;config)
 * = 0 then I(trait; g(config)) = 0 for ANY g, quantum or animated included: you cannot compute signal
 * that is not in the data (humanDesignProfilingCarriesNoSignal, made permanent). But a CODE crowd
 * carries REAL structure — the census, the module graph, the compression ceiling are non-uniform,
 * computable signal — so it CAN be profiled and managed by its own structure, which is exactly what
 * the enforcement does. Code crowd management is real where human profiling is empty; automate
 * development = the self-managing gate loop. */
export declare function theCrowdThatCarriesSignalIsTheCode(matrix?: MindMatrix): {
    computes: boolean;
    codeCrowd: number;
    ceiling: number;
    facets: {
        facet: string;
        on: boolean;
    }[];
    statement: string;
    boundary: string;
};
/**
 * VENDORED, NOT WRITTEN. Served by the QPU `css` tool — "the quantum UI as CSS alone: the stylesheet derived
 * from the key 432" — and held byte for byte. 20219 bytes, 3595 gzipped: 3.2x smaller than Pico 2.0.6, 8.59x
 * than Bootstrap 5.3.3, 17.97x than Bulma 1.0.2, gzipped, size only, render time not measured — the server's
 * own comparison, run through its own protocol, and its own refusal to claim more than size.
 *
 * It carries --qpu-coin and --qpu-coil, the two faces scripts/verify/witnesses.ts mints onto the 64-cell hexbit.
 *
 * (c) Tsvetan Rouschev, CC-BY-NC-ND-4.0 — https://uuidna.com/license. The licence travels with the content
 * because the server requires it to: attribute the author, distribute no derivative. A change belongs upstream
 * in the tool and arrives here by being served again, which is why QPU_SDK_SHA384 is checked, not trusted.
 */
export declare const QPU_SDK_SHA384: "ce115f16c90263ca145c6d40d580bf4b5f43c09c1c88978d087f6b1eeffb9b014725f35777b319b387472ae740ecfa5e";
/**
 * The vendored block, read from .vitepress/data/qpu-sdk.json and checked against the hash above.
 *
 * It sat in this file as a 20219-byte template literal and brought the fold to 1875 bytes of the monolith
 * threshold, so the next line added here would have tripped a gate on someone else's stylesheet. The hash stays
 * in the code and the bytes live in the data: neither can drift without the other objecting, which is what a
 * cross-check means here — a file that only checks itself cannot catch a stale copy of itself. Checking the
 * data against its own recorded sha would have been exactly that, and would have decided nothing.
 */
export declare function qpuSdkCss(root?: string): string;
/** The body, relocated byte for byte from src/render/ui/style.css. Policed by scanCssForHardcoded(). */
export declare const UI_BODY_CSS = "/* shadcn graph \u2014 ui-* BEM styled from --ich-* / --vp-* only. Proven by scanCssForHardcoded(). */\n\n:root {\n  --ui-background: var(--vp-c-bg);\n  --ui-foreground: var(--vp-c-text-1);\n  --ui-card: var(--vp-c-bg-soft);\n  --ui-card-foreground: var(--vp-c-text-1);\n  --ui-primary: var(--vp-c-brand-1);\n  --ui-primary-foreground: var(--vp-c-bg);\n  --ui-secondary: var(--vp-c-default-soft);\n  --ui-secondary-foreground: var(--vp-c-text-1);\n  --ui-muted: var(--vp-c-default-soft);\n  --ui-muted-foreground: var(--vp-c-text-2);\n  --ui-accent: var(--vp-c-brand-soft);\n  --ui-accent-foreground: var(--vp-c-brand-1);\n  --ui-destructive: var(--vp-c-danger-1);\n  --ui-destructive-foreground: var(--vp-c-bg);\n  --ui-border: var(--vp-c-divider);\n  --ui-input: var(--vp-c-divider);\n  --ui-ring: var(--vp-c-brand-1);\n  --ui-radius: var(--vp-movie-radius, var(--ich-radius-sm));\n}\n\n.ui-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: calc(var(--ich-sp4) * calc(1 / 2));\n  border-radius: var(--ui-radius);\n  font-weight: 600;\n  line-height: var(--ich-lh-snug);\n  cursor: pointer;\n  border: var(--ich-line) solid transparent;\n  transition:\n    color var(--ich-dur-fast) var(--ich-ease),\n    background-color var(--ich-dur-fast) var(--ich-ease),\n    border-color var(--ich-dur-fast) var(--ich-ease);\n  text-shadow: var(--vp-hero-text-shadow, none);\n}\n\n.ui-button--default {\n  background: var(--ui-primary);\n  color: var(--ui-primary-foreground);\n}\n\n.ui-button--outline {\n  background: transparent;\n  color: inherit;\n  border-color: var(--ui-border);\n}\n\n.ui-button--outline[aria-selected='true'],\n.ui-button--outline.ui-button--active {\n  border-color: var(--ui-ring);\n  color: var(--ui-ring);\n}\n\n.ui-button--ghost {\n  background: transparent;\n  color: inherit;\n}\n\n.ui-button--link {\n  background: transparent;\n  color: var(--ui-ring);\n  border-color: transparent;\n  text-decoration: underline;\n}\n\n.ui-button--sm {\n  font-size: var(--ich-em-card-meta);\n  padding: calc(var(--ich-sp4) * calc(1 / 4)) calc(var(--ich-sp4) * calc(3 / 4));\n}\n\n.ui-button--md {\n  font-size: var(--ich-em-card-title);\n  padding: calc(var(--ich-sp4) * calc(1 / 2)) calc(var(--ich-sp4) * calc(3 / 4));\n}\n\n.ui-button--lg {\n  font-size: var(--ich-em-card-heading);\n  padding: calc(var(--ich-sp4) * calc(3 / 4)) calc(var(--ich-sp4) * calc(3 / 2));\n}\n\n.ui-badge {\n  display: inline-flex;\n  align-items: center;\n  border-radius: var(--ich-radius-pill);\n  padding: calc(var(--ich-sp4) * calc(1 / 4)) calc(var(--ich-sp4) * calc(3 / 4));\n  font-size: var(--ich-em-card-meta);\n  font-weight: 600;\n  line-height: var(--ich-lh-tight);\n}\n\n.ui-badge--default {\n  background: var(--ui-primary);\n  color: var(--ui-primary-foreground);\n}\n\n.ui-badge--secondary {\n  background: var(--ui-secondary);\n  color: var(--ui-secondary-foreground);\n}\n\n.ui-badge--outline {\n  background: transparent;\n  border: var(--ich-line) solid var(--ui-border);\n  color: inherit;\n}\n\n/* Status badges \u2014 colours from sealed --status-* (light/dark recomputed in tokens.css). */\n.ui-badge--status-ready {\n  background: var(--status-ready);\n  color: var(--status-ready-fg);\n  border: var(--ich-line) solid var(--status-ready);\n}\n.ui-badge--status-ok {\n  background: var(--status-ok);\n  color: var(--status-ok-fg);\n  border: var(--ich-line) solid var(--status-ok);\n}\n.ui-badge--status-gap {\n  background: var(--status-gap);\n  color: var(--status-gap-fg);\n  border: var(--ich-line) solid var(--status-gap);\n}\n.ui-badge--status-warn {\n  background: var(--status-warn);\n  color: var(--status-warn-fg);\n  border: var(--ich-line) solid var(--status-warn);\n}\n.ui-badge--status-partial {\n  background: var(--status-partial);\n  color: var(--status-partial-fg);\n  border: var(--ich-line) solid var(--status-partial);\n}\n.ui-badge--status-error {\n  background: var(--status-error);\n  color: var(--status-error-fg);\n  border: var(--ich-line) solid var(--status-error);\n}\n.ui-badge--status-refused {\n  background: var(--status-refused);\n  color: var(--status-refused-fg);\n  border: var(--ich-line) solid var(--status-refused);\n}\n.ui-badge--status-ci {\n  background: var(--status-ci);\n  color: var(--status-ci-fg);\n  border: var(--ich-line) solid var(--status-ci);\n}\n\n.ui-badge--on {\n  border-color: oklch(var(--ich-oklch-l-glyph) var(--ich-oklch-c-gateway) calc(360deg * 7 / 18) / var(--ich-oklch-a-gateway));\n  opacity: 1;\n}\n\n.ui-badge--off {\n  opacity: var(--ich-op-muted);\n}\n\n.ui-badge--fusion {\n  border-color: oklch(var(--ich-oklch-l-glyph) var(--ich-oklch-c-gateway) calc(360deg / 6) / var(--ich-oklch-a-fusion));\n  color: oklch(var(--ich-oklch-l-glyph) var(--ich-oklch-c-gateway) calc(360deg / 6));\n  text-transform: uppercase;\n  letter-spacing: var(--ich-track-wide);\n}\n\n.ui-card {\n  position: relative;\n  overflow: hidden;\n  margin: var(--ich-sp4) 0;\n  background: var(--ui-card);\n  color: var(--ui-card-foreground);\n  border: var(--ich-line) solid var(--ui-border);\n  border-radius: var(--ui-radius);\n}\n\n.ui-card--ghost {\n  background: transparent;\n  border-style: dashed;\n}\n\n.ui-card__content {\n  position: relative;\n  z-index: 1;\n  padding: var(--vp-movie-pad-y, var(--ich-sp4)) var(--vp-movie-pad-x, var(--ich-sp4));\n}\n\n.ui-input,\n.ui-textarea {\n  display: block;\n  width: 100%;\n  border: var(--ich-line) solid var(--ui-input);\n  border-radius: var(--ui-radius);\n  background: var(--ui-background);\n  color: var(--ui-foreground);\n  padding: calc(var(--ich-sp4) * calc(1 / 2)) var(--ich-sp4);\n  font-size: var(--ich-em-card-title);\n  line-height: var(--ich-lh-normal);\n}\n\n.ui-textarea {\n  min-height: calc(var(--ich-sp10) * 3);\n  resize: vertical;\n}\n\n.ui-label {\n  display: block;\n  font-size: var(--ich-em-card-title);\n  font-weight: 600;\n  margin-bottom: calc(var(--ich-sp4) * calc(1 / 2));\n}\n\n.ui-checkbox {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: calc(var(--ich-sp4) + var(--ich-sp2));\n  height: calc(var(--ich-sp4) + var(--ich-sp2));\n  border: var(--ich-line) solid var(--ui-border);\n  border-radius: calc(var(--ich-radius-sm) * calc(1 / 2));\n  background: var(--ui-background);\n}\n\n.ui-checkbox[data-state='checked'] {\n  background: var(--ui-primary);\n  border-color: var(--ui-primary);\n  color: var(--ui-primary-foreground);\n}\n\n.ui-switch {\n  position: relative;\n  width: calc(var(--ich-sp10) + var(--ich-sp4));\n  height: calc(var(--ich-sp4) + var(--ich-sp2));\n  border-radius: var(--ich-radius-pill);\n  background: var(--ui-muted);\n  border: var(--ich-line) solid var(--ui-border);\n}\n\n.ui-switch[data-state='checked'] {\n  background: var(--ui-primary);\n}\n\n.ui-switch__thumb {\n  display: block;\n  width: calc(var(--ich-sp4) + var(--ich-sp1));\n  height: calc(var(--ich-sp4) + var(--ich-sp1));\n  border-radius: var(--ich-radius-pill);\n  background: var(--ui-background);\n  transform: translateX(calc(var(--ich-sp4) * calc(1 / 4)));\n  transition: transform var(--ich-dur-fast) var(--ich-ease);\n}\n\n.ui-switch[data-state='checked'] .ui-switch__thumb {\n  transform: translateX(calc(var(--ich-sp10) - var(--ich-sp1)));\n}\n\n.ui-separator {\n  background: var(--ui-border);\n  flex-shrink: 0;\n}\n\n.ui-separator[data-orientation='horizontal'] {\n  height: var(--ich-line);\n  width: 100%;\n}\n\n.ui-separator[data-orientation='vertical'],\n.ui-separator--vertical {\n  width: var(--ich-line);\n  height: 100%;\n}\n\n.ui-avatar {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  width: calc(var(--ich-sp10) + var(--ich-sp4));\n  height: calc(var(--ich-sp10) + var(--ich-sp4));\n  border-radius: var(--ich-radius-pill);\n  background: var(--ui-muted);\n  color: var(--ui-muted-foreground);\n}\n\n.ui-avatar__image {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.ui-alert {\n  border: var(--ich-line) solid var(--ui-border);\n  border-radius: var(--ui-radius);\n  padding: var(--ich-sp4);\n}\n\n.ui-alert--destructive {\n  border-color: var(--ui-destructive);\n  color: var(--ui-destructive);\n}\n\n.ui-alert__title {\n  margin: 0 0 calc(var(--ich-sp4) * calc(1 / 2));\n  font-weight: 600;\n}\n\n.ui-alert__body {\n  margin: 0;\n  font-size: var(--ich-em-card-title);\n  line-height: var(--ich-lh-relaxed);\n}\n\n.ui-progress {\n  position: relative;\n  overflow: hidden;\n  height: calc(var(--ich-sp4) * calc(1 / 2));\n  border-radius: var(--ich-radius-pill);\n  background: var(--ui-muted);\n}\n\n.ui-progress__indicator {\n  height: 100%;\n  width: 100%;\n  background: var(--ui-primary);\n  transition: transform var(--ich-dur-fast) var(--ich-ease);\n}\n\n.ui-skeleton {\n  border-radius: var(--ui-radius);\n  background: var(--ui-muted);\n  min-height: calc(var(--ich-sp10) + var(--ich-sp4));\n  animation: ui-skeleton-pulse var(--ich-dur) var(--ich-ease) infinite alternate;\n}\n\n@keyframes ui-skeleton-pulse {\n  from {\n    opacity: var(--ich-op-card-meta);\n  }\n\n  to {\n    opacity: var(--ich-op-card-soft);\n  }\n}\n\n.ui-aspect-ratio {\n  overflow: hidden;\n}\n\n.ui-tabs__list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: calc(var(--ich-sp4) * calc(1 / 2));\n  margin-bottom: var(--ich-sp4);\n}\n\n.ui-tabs__trigger {\n  border: var(--ich-line) solid var(--ui-border);\n  background: transparent;\n  color: inherit;\n  border-radius: var(--ich-radius-sm);\n  padding: calc(var(--ich-sp4) * calc(1 / 2)) var(--ich-sp4);\n  cursor: pointer;\n}\n\n.ui-tabs__trigger[data-state='active'] {\n  border-color: var(--ui-ring);\n  color: var(--ui-ring);\n}\n\n.ui-tabs__content {\n  padding-top: var(--ich-sp4);\n}\n\n.ui-accordion__item {\n  border-bottom: var(--ich-line) solid var(--ui-border);\n}\n\n.ui-accordion__trigger {\n  display: flex;\n  width: 100%;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--ich-sp4) 0;\n  font-weight: 600;\n  cursor: pointer;\n  background: transparent;\n  border: 0;\n  color: inherit;\n}\n\n.ui-accordion__content {\n  padding-bottom: var(--ich-sp4);\n  font-size: var(--ich-em-card-title);\n  line-height: var(--ich-lh-relaxed);\n}\n\n.ui-collapsible__trigger {\n  cursor: pointer;\n  font-weight: 600;\n}\n\n.ui-collapsible__content {\n  padding: var(--ich-sp4) 0;\n}\n\n.ui-tooltip__content {\n  border-radius: var(--ich-radius-sm);\n  border: var(--ich-line) solid var(--ui-border);\n  background: var(--ui-background);\n  color: var(--ui-foreground);\n  padding: calc(var(--ich-sp4) * calc(1 / 2)) var(--ich-sp4);\n  font-size: var(--ich-em-card-meta);\n  /* --ich-glow is a COLOUR. `box-shadow: <colour>` with no offsets is invalid CSS, so this whole\n     declaration was dropped by every browser and the tooltip had no shadow \u2014 while `, none` made\n     the absence read as a decision. The geometry comes off the ladder; the colour is the token. */\n  box-shadow: 0 var(--ich-sp2) var(--ich-sp4) var(--ich-glow);\n}\n";
/** The three theme sheets, relocated byte for byte from .vitepress/theme/. */
export declare const UI_THEME_CSS = "/* Computed movie design \u2014 transparent surfaces; layout/accent from --vp-movie-* vars. */\n.vp-with-hero-movie {\n  /* The LIVE computed ink \u2014 no shadows: the negative-law pole opposite the field, tinted by the\n     CURRENT field hue. --vp-hero-ink is written on the movie's own paint tick (page-level), and each\n     card scopes its own from its card field. Explicit colours (links, brand, marks) still win. */\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n  background: transparent;\n}\n\n.vp-with-hero-movie .VPHomeHero .container,\n.vp-with-hero-movie .VPHomeHero .main,\n.vp-with-hero-movie .VPHomeHero .image {\n  background: transparent !important;\n}\n\n.vp-with-hero-movie .VPHomeHero .text,\n.vp-with-hero-movie .VPHomeHero .tagline,\n.vp-with-hero-movie .ui-card__content,\n.vp-with-hero-movie .ui-card__content :where(h1, h2, h3, h4, p, li, span) {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n}\n\n.vp-with-hero-movie .ui-card {\n  position: relative;\n  overflow: hidden;\n  margin: var(--vp-movie-card-margin) 0;\n  background: transparent;\n  border: var(--ich-line) solid var(--vp-hero-border);\n  border-radius: var(--vp-movie-radius);\n}\n\n.vp-with-hero-movie .ui-card__content {\n  position: relative;\n  z-index: 1;\n  padding: var(--vp-movie-pad-y) var(--vp-movie-pad-x);\n  background: transparent;\n  backdrop-filter: none;\n}\n\n.vp-with-hero-movie .ui-card__movie {\n  min-height: var(--vp-movie-min-h);\n}\n\n.vp-with-hero-movie .ui-card::after {\n  content: '';\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: var(--vp-movie-accent-h);\n  z-index: 2;\n  background: linear-gradient(\n    var(--vp-movie-gradient-angle),\n    var(--vp-movie-accent-1),\n    var(--vp-movie-accent-2),\n    transparent\n  );\n  pointer-events: none;\n}\n\n.vp-with-hero-movie .ui-card--ghost {\n  border: var(--ich-line) dashed var(--vp-hero-border);\n}\n\n.vp-with-hero-movie .ui-card--ghost .ui-card__content {\n  background: transparent !important;\n}\n\n.vp-with-hero-movie .decoded-card__crosslinks {\n  gap: var(--vp-movie-gap) calc(var(--vp-movie-gap) * 9 / 5);\n}\n\n.vp-with-hero-movie .decoded-card__crosslinks-label {\n  opacity: var(--vp-movie-fade);\n}\n\n.vp-with-hero-movie .decoded-card__crosslink {\n  color: var(--vp-movie-link);\n  border-bottom-color: var(--vp-movie-link);\n}\n\n.vp-with-hero-movie .decoded-card__crosslink:hover {\n  color: var(--vp-movie-accent-1);\n}\n\n.vp-with-hero-movie .decoded-card__mark {\n  color: var(--vp-movie-mark-off);\n}\n\n.vp-with-hero-movie .decoded-card__mark--on {\n  color: var(--vp-movie-mark-on);\n}\n\n.vp-with-hero-movie .decoded-card__boundary {\n  opacity: var(--vp-movie-fade);\n}\n\n.vp-with-hero-movie .VPHome h2 {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n  letter-spacing: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(1em / 16));\n}\n\n/* Sidebars and doc asides \u2014 transparent so the background movie shows through. */\n.vp-with-hero-movie .VPSidebar,\n.vp-with-hero-movie .VPSidebar .curtain {\n  background-color: transparent !important;\n  box-shadow: none;\n}\n\n.vp-with-hero-movie .VPDoc .aside-curtain {\n  background: linear-gradient(transparent, transparent) !important;\n}\n\n.vp-with-hero-movie .VPLocalNav {\n  background-color: transparent;\n}\n\n.vp-with-hero-movie .VPNavBar:not(.home),\n.vp-with-hero-movie .VPNavBar.screen-open {\n  background-color: transparent;\n}\n\n.vp-with-hero-movie .VPSidebar :where(.item, .text, .title, .link),\n.vp-with-hero-movie .VPDocAside :where(.outline-link, .outline-title, .content),\n.vp-with-hero-movie .VPDocAside .revolut-aside :where(.ui-aside__title, .revolut-aside__link, .revolut-aside__receipt),\n.vp-with-hero-movie .VPLocalNav :where(.menu-text, .outline-link) {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n}\n\n.vp-with-hero-movie .VPDocAside .revolut-aside {\n  margin-top: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(5 / 4));\n}\n\n.vp-with-hero-movie .VPContent,\n.vp-with-hero-movie .VPDoc,\n.vp-with-hero-movie .VPDoc .content,\n.vp-with-hero-movie .VPDoc .aside-container {\n  background: transparent;\n}\n\n.vp-with-hero-movie .VPFooter {\n  background-color: transparent;\n}\n\n.vp-with-hero-movie .VPFooter :where(.message, .copyright) {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n}\n\n.vp-with-hero-movie .VPHomeHero,\n.vp-with-hero-movie .VPHomeHero .text,\n.vp-with-hero-movie .VPHomeHero .tagline {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n}\n\n.vp-with-hero-movie .VPDoc .VPHomeHero {\n  margin: 0 0 calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(3 / 2));\n}\n\n.vp-with-hero-movie .universal-page,\n.vp-with-hero-movie .universal-page :where(h1, h2, h3, p, li),\n.vp-with-hero-movie .universal-page .rosetta-ray,\n.vp-with-hero-movie .vp-doc :where(h1, h2, h3, h4, p, li) {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n}\n\n\n/* Code and custom blocks \u2014 translucent over the movie, still readable. */\n.vp-with-hero-movie .vp-code-block,\n.vp-with-hero-movie div[class*='language-'] {\n  background-color: var(--vp-code-block-bg) !important;\n}\n\n.vp-with-hero-movie :not(pre) > code {\n  background-color: var(--vp-code-bg);\n}\n\n.vp-with-hero-movie .custom-block {\n  background-color: var(--vp-hero-bg-ghost);\n  border-color: var(--vp-hero-border);\n}\n\n.vp-with-hero-movie .VPNavBar.home,\n.vp-with-hero-movie .VPNavBar:not(.has-sidebar):not(.home.top) {\n  background-color: transparent;\n}\n\n.vp-with-hero-movie .VPHome,\n.vp-with-hero-movie .VPHomeContent,\n.vp-with-hero-movie .VPHome .container {\n  background: transparent;\n}\n\n.vp-with-hero-movie .VPHome h3,\n.vp-with-hero-movie .VPHome h4 {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n}\n\n.vp-with-hero-movie .VPNavScreen {\n  background-color: transparent;\n}\n\n.vp-with-hero-movie .VPNavScreen :where(.menu-link, .button, .title) {\n  color: var(--vp-hero-ink, var(--vp-c-text-1));\n}\n\n/* Universal page template \u2014 rosetta ray headers + computed spacing. */\n.universal-page {\n  max-width: min(100%, calc(var(--ich-rosetta-measure) + var(--vp-movie-gap, var(--ich-sp6)) * 8));\n  margin-inline: auto;\n  padding: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(1 / 2)) 0\n    calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(5 / 4));\n}\n\n/* Complete CLI roster \u2014 fused from themeConfig.cliRoster; formula-only values (cssMath law). */\n.cli-roster__list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(1 / 2));\n  list-style: none;\n  padding: 0;\n}\n\n.rosetta-ray {\n  display: flex;\n  align-items: baseline;\n  gap: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(3 / 5));\n  text-shadow: var(--vp-hero-text-shadow);\n}\n\n.rosetta-ray__glyph {\n  color: oklch(var(--ich-oklch-l-glyph) var(--ich-oklch-c-glyph) calc(var(--ray-hue) * 1deg));\n}\n\n.rosetta-ray__name {\n  opacity: var(--vp-movie-fade);\n  letter-spacing: var(--ich-track-wide);\n}\n\n.corpus-grid .linked-hero-card {\n  min-height: var(--ich-card-min);\n}\n\n.hub-card-grid .linked-hero-card,\n.tag-browser .linked-hero-card,\n.trinity-gateways__related-cards .linked-hero-card {\n  min-height: var(--ich-card-min-sm);\n}\n\n.proof__ok {\n  color: var(--vp-movie-mark-on);\n}\n\n/* Computed surfaces \u2014 inherit VitePress .vp-doc scale; spacing from --vp-movie-* + --ich-* vars. */\n\n/* UPSTREAM SHIM (vitepress 2.0.0-alpha.17): VPSidebar.vue reads --vp-c-shadow-3, a token the theme\n   renamed to --vp-shadow-3 \u2014 undefined, so the open-sidebar shadow silently vanished. Found by the\n   live defined-vs-used token scan (css improve wave); remove when upstream fixes VPSidebar. */\n:root {\n  --vp-c-shadow-3: var(--vp-shadow-3);\n}\n\n.vp-doc,\n.vp-with-hero-movie .vp-doc {\n  line-height: var(--vp-movie-line-height, var(--ich-lh-snug));\n}\n\n.vp-with-hero-movie .vp-doc :where(p, ul, ol, dl, blockquote) {\n  margin-block: var(--vp-movie-gap, var(--ich-sp6));\n}\n\n.vp-with-hero-movie .vp-doc :where(h1, h2, h3, h4) {\n  margin-block-end: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(5 / 6));\n}\n\n.vp-with-hero-movie .vp-doc h2 + *,\n.vp-with-hero-movie .vp-doc h3 + * {\n  margin-block-start: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(2 / 3));\n}\n\n.vp-with-hero-movie .ui-card__content.vp-doc {\n  font-size: inherit;\n}\n\n.vp-with-hero-movie .ui-card__content.vp-doc :where(ul, ol) {\n  padding-inline-start: calc(var(--vp-movie-pad-x, var(--ich-sp8)) * calc(9 / 8));\n}\n\n.vp-with-hero-movie .universal-page.vp-doc .rosetta-ray {\n  margin-block: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(5 / 4))\n    calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(2 / 3));\n}\n\n.vp-with-hero-movie .universal-page.vp-doc .page-proof {\n  opacity: var(--vp-movie-fade, var(--ich-op-soft));\n}\n\n.vp-with-hero-movie .vp-home-hero-doc .VPHomeHero .tagline {\n  line-height: var(--vp-movie-line-height, var(--ich-lh-snug));\n  margin-block: var(--vp-movie-gap, var(--ich-sp6));\n}\n\n.vp-with-hero-movie .VPDoc .vp-home-hero-doc {\n  margin-block-end: calc(var(--vp-movie-gap, var(--ich-sp6)) * calc(3 / 2));\n}\n";
/**
 * Write it. The stylesheet had a drift gate and no way to satisfy it: css.tokens-drift would fail the commit
 * and the only generator was a one-off script in a scratch directory, which is how README.md spent this session
 * drifted — a generated file whose generator nobody could name. One entry, `npm run sync:stylesheet`, and the
 * gate that refuses the commit names it.
 */
export declare function writeUiStylesheet(root?: string): {
    bytes: number;
};
/** The whole stylesheet the site loads, in the order the five import lines used to load it. */
export declare function renderUiStylesheet(root?: string): string;
/** CLI: npm run sync:stylesheet — emit the one stylesheet the site loads. */
export declare function runSyncStylesheetExit(root?: string): number;
