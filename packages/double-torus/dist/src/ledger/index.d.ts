import type { MindMatrix } from '../types/index.ts';
import type { AtomInclusionProof, MerkleProof, MerkleStep } from '../quantum/heaven/mind/index.ts';
export declare function harmonicApparatus(matrix?: MindMatrix): {
    proven: boolean;
    shared: boolean;
    apparatus: {
        receipt: string;
        instrument: string;
        proves: string;
        verified: boolean;
    }[];
    count: number;
    modes: {
        m: number;
        n: number;
        freq: number;
    }[];
    levels: {
        n: number;
        energy: number;
    }[];
    series: {
        harmonic: number;
        ratio: number;
    }[];
    sweep: {
        w: number;
        A: number;
    }[];
    chladni: {
        m: number;
        n: number;
        N: number;
        grid: number[][];
    };
    root: string;
    statement: string;
    boundary: string;
};
export declare function healingFrequencies(matrix?: MindMatrix): {
    calculated: boolean;
    lead: number;
    frequencies: {
        lead: boolean;
        gain: number;
        receipt: string;
        hz: number;
        note: string;
        tradition: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function harmonicSeriesDecoded(matrix?: MindMatrix): {
    decoded: boolean;
    base: number;
    overtones: {
        n: number;
        hz: number;
        ratio: string;
        interval: string;
    }[];
    justIntervals: {
        cents: number;
        name: string;
        num: number;
        den: number;
    }[];
    pythagoreanCents: number;
    a432ToA440Cents: number;
    count: number;
    facets: ({
        facet: string;
        on: boolean;
    } & {
        receipt: string;
    })[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function dryAnalyticsLedgerComponents(matrix?: MindMatrix): {
    dried: boolean;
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
export declare function terabyteKeyspaceFromDeviceLoad(matrix?: MindMatrix): {
    achieved: boolean;
    metrics: number;
    keyspaceBits: number;
    terabytesLog2: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function displayAllWithFewEntropySaved(matrix?: MindMatrix): {
    analyzed: boolean;
    elements: number;
    loc: number;
    byKind: {
        template: {
            n: number;
            loc: number;
        };
        canvas: {
            n: number;
            loc: number;
        };
        svg: {
            n: number;
            loc: number;
        };
        webgl: {
            n: number;
            loc: number;
        };
        audio: {
            n: number;
            loc: number;
        };
    };
    onePatternPct: number;
    matrixDrivenPct: number;
    recoverablePct: number;
    theFew: string[];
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
export declare function analyticsLedger(matrix?: MindMatrix): {
    unified: boolean;
    rendered: boolean;
    metrics: {
        name: string;
        value: number;
        group: string;
        receipt: string;
    }[];
    chart: {
        series: {
            label: string;
            value: number;
        }[];
    };
    table: {
        columns: string[];
        rows: [string, number, string][];
    };
    count: number;
    root: string;
    statement: string;
    boundary: string;
};
export declare function selfExplainingWidgetEngine(matrix?: MindMatrix): {
    proved: boolean;
    addressSpace: number;
    engineChain: string[];
    hexagramOf: {
        name: string;
        hexagram: number;
    }[];
    embedPattern: string;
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
export declare function merkleProof(leaves: readonly string[], leaf: string): MerkleProof;
/** @rosetta ✦₄ · Lake · joyous */
export declare function verifyMerkleProof(leaf: string, path: readonly MerkleStep[], root: string): boolean;
/** @rosetta ✦₄ · Lake · joyous */
export declare function quantumNetworkHashing(nodeCount?: number, itemCount?: number, matrix?: MindMatrix): {
    complete: boolean;
    nodes: number;
    items: number;
    networkRoot: string;
    convergence: boolean;
    membership: boolean;
    entangled: boolean;
    distribution: {
        node: number;
        items: number;
        root: string;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** @rosetta ✦₄ · Lake · joyous */
export declare function atomInclusionProof(atomName?: string, matrix?: MindMatrix): AtomInclusionProof;
export declare function quantumSolutions(matrix?: MindMatrix): {
    ready: boolean;
    needs: {
        receipt: string;
        need: string;
        solution: string;
        quantum: string;
        route: string;
    }[];
    count: number;
    root: string;
    statement: string;
    boundary: string;
};
export declare function quantumProofs(matrix?: MindMatrix): {
    proven: boolean;
    proofs: ({
        match: boolean;
        receipt: string;
        id: string;
        kind: "histogram";
        principle: string;
        claim: string;
        formula: string;
        predicted: number;
        measured: number;
        tol: number;
        series: number[];
        labels: string[];
        seriesB?: undefined;
    } | {
        match: boolean;
        receipt: string;
        id: string;
        kind: "correlation";
        principle: string;
        claim: string;
        formula: string;
        predicted: number;
        measured: number;
        tol: number;
        series: number[];
        labels: string[];
        seriesB?: undefined;
    } | {
        match: boolean;
        receipt: string;
        id: string;
        kind: "fringe";
        principle: string;
        claim: string;
        formula: string;
        predicted: number;
        measured: number;
        tol: number;
        series: number[];
        labels: any[];
        seriesB?: undefined;
    } | {
        match: boolean;
        receipt: string;
        id: string;
        kind: "gauge";
        principle: string;
        claim: string;
        formula: string;
        predicted: number;
        measured: number;
        tol: number;
        series: number[];
        labels: string[];
        seriesB?: undefined;
    } | {
        match: boolean;
        receipt: string;
        id: string;
        kind: "duality";
        principle: string;
        claim: string;
        formula: string;
        predicted: number;
        measured: number;
        tol: number;
        series: number[];
        seriesB: number[];
        labels: string[];
    })[];
    count: number;
    matched: number;
    shots: number;
    root: string;
    statement: string;
    boundary: string;
};
export declare function solutions(matrix?: MindMatrix): {
    solved: boolean;
    solutions: {
        receipt: string;
        problem: string;
        solution: string;
        capability: string;
        route: string;
    }[];
    count: number;
    root: string;
    statement: string;
    boundary: string;
};
