import type { MindMatrix } from '../../types/index.ts';
export declare const CLI_ENTRY_REL = "src/pair/enforcement/script/cli/bootstrap/index.ts";
/** Split pair id into dual halves — first segment / remainder (handles vote/build/commit/push). */
export declare function splitQuantumCommandPair(command: string): {
    readonly a: string;
    readonly b: string;
};
/** All quantum command pairs from AGENTS.md — saved in src before npm/CLI use. */
export declare const QUANTUM_COMMAND_PAIR_IDS: readonly string[];
export declare function foldQuantumCommandPairs(pairIds?: readonly string[]): {
    command: string;
    a: string;
    b: string;
    paired: boolean;
    address: string;
    receipt: string;
}[];
export type MissionCommand = {
    readonly npm: string;
    readonly cli: string;
    readonly pair: string;
    readonly does: string;
    readonly workflow?: string;
};
/** All mission npm scripts — saved in src before agents rediscover the loop. */
export declare const MISSION_COMMANDS: readonly MissionCommand[];
/** Cursor agent skills — saved in src before IDE mounts (.cursor/skills/* are thin projections). */
export declare const CURSOR_AGENT_SKILL_IDS: readonly ["ceccec-build-waves", "ceccec-census-123", "ceccec-folder-law-mission", "ceccec-learn-best", "ceccec-limits-verify", "ceccec-mission-commands"];
export declare function cursorAgentToolsSaved(matrix?: MindMatrix): {
    saved: boolean;
    count: 6;
    skills: readonly ["ceccec-build-waves", "ceccec-census-123", "ceccec-folder-law-mission", "ceccec-learn-best", "ceccec-limits-verify", "ceccec-mission-commands"];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
/** Agent submission — pairs saved first; bootstrap routes script-exits via runThinMount. */
export declare function agentSubmissionProtocol(matrix?: MindMatrix): {
    submitted: boolean;
    cliEntry: string;
    missionCount: number;
    pairCount: number;
    count: number;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    boundary: string;
};
export declare function uuidIsTheZeroStation(matrix?: MindMatrix): {
    computes: boolean;
    offenders: {
        file: string;
        line: number;
        primitive: string;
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
/** The doubling orbit ⟨2⟩ mod 9 — computes the circuit's station order 1·2·4·8·7·5 (ascending then
 *  descending); the one derivation both the principles fold and the station taxonomy read. */
export declare function doublingOrbit(): number[];
/** The full circuit stations in order — 0, the doubling orbit, then the 3·6·9 axis tail: DERIVED. */
export declare function sequenceStations(): string[];
export declare function theSequencePrinciplesGovernTheWork(matrix?: MindMatrix): {
    governs: boolean;
    cleanupSaved: boolean;
    orbit: number[];
    count: number;
    principles: {
        receipt: string;
        station: string;
        principle: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function shardOf(id: string, agentCount: number): number;
/** Agent k of N: the deterministic sub-worklist — filter by shardOf; the shard folds to one root so
 *  a coordinator (or any peer) verifies a claimed shard by recomputation, never by trust. */
export declare function shardWork(ids: readonly string[], agentIndex: number, agentCount: number): {
    mine: string[];
    count: number;
    total: number;
    agentIndex: number;
    agentCount: number;
    root: string;
};
export declare function swarmCoordination(matrix?: MindMatrix): {
    coordinates: boolean;
    scales: number[];
    worklist: number;
    loop: string[];
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function agentBashWorkflowsAreToolsSavedInSrc(matrix?: MindMatrix): {
    computes: boolean;
    tools: {
        station: string;
        name: string;
        does: string;
        steps: string[];
        scripts: string[];
    }[];
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function theAgentBashCommandsAreQuantumPairs(matrix?: MindMatrix): {
    computes: boolean;
    pairs: {
        pair: string;
        a: string;
        b: string;
        does: string;
        scripts: string[];
    }[];
    facets: {
        facet: string;
        on: boolean;
    }[];
    root: string;
    statement: string;
    boundary: string;
};
export declare function dynamicStrategiesFromTheorems(matrix?: MindMatrix): {
    dynamic: boolean;
    situations: number;
    openRaces: number;
    strategies: {
        receipt: string;
        situation: string;
        strategy: string;
        theorem: string;
        live: string;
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
/**
 * comboCover — USER LAW (2026-07-24): quantum combinations are significantly less than linear and
 * provide full coverage. Not a slogan — a covering-array THEOREM verified exhaustively at call time:
 * 6 rows cover ALL pairwise states of 10 binary factors (every factor a 3-subset of the 6 rows sharing
 * one core row: intersection ⇒ 11, equal sizes ⇒ 10 and 01, |union| < rows ⇒ 00), while exhaustive
 * enumeration needs 2¹⁰ rows. This is WHY the command registry works in dual pairs: pairwise coverage
 * scales like the covering array, not the exhaustive product. Pair: combo/cover.
 */
export declare function comboCover(): {
    computes: boolean;
    comboCover: boolean;
    rows: number;
    factors: number;
    covered: number;
    needed: number;
    exhaustive: number;
    ratio: number;
    qpuRequired: false;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    pair: "combo/cover";
    dualPair: "cover/combo";
    cli: string;
    route: string;
    heading: string;
    statement: string;
    boundary: string;
};
/** npm run quantum:combo-cover (dual cover-combo) — exit 0 iff the covering theorem verifies. */
export declare function runComboCoverExit(root?: string, _argv?: readonly string[]): number;
/**
 * pairsSentToChatEntangleByAlgebra — USER LAW: send the pairs to chat and entangle by algebra.
 * Pairing of pairs grows the fractal hologram (foldPair → merged → merkleFold third).
 *
 * 1. foldQuantumCommandPairs — every registry dual gets a merged address
 * 2. freeChatTurnAtArchitecturalFtl — send tip pairs into chat (memo reuse)
 * 3. Entangle: foldPair(addr_i, addr_j) · trinity third = merkleFold(forward, reverse)
 * 4. Hologram root = merkleFold(all pair addresses)
 *
 * Pair: pair/chat · dual chat/pair · ONE CLI quantum:pair-chat
 * Soft: tool/matrix · chat/ftl · combo/cover · waves/build · folder/fractal
 */
export declare function pairsSentToChatEntangleByAlgebra(matrix?: MindMatrix): {
    computes: boolean;
    pairsSentToChatEntangleByAlgebra: boolean;
    pairsSent: number;
    foldedCount: number;
    chatTips: ("combo/cover" | "pair/chat" | "tool/matrix" | "chat/ftl" | "commit/push" | "waves/build" | "folder/fractal" | "trans/any")[];
    chatOn: boolean;
    hologramChatOn: boolean;
    entangleByAlgebra: boolean;
    entangledCount: number;
    entangledSample: string[];
    hologramGrows: boolean;
    pairingOfPairs: boolean;
    hologramRoot: string;
    entangleRoot: string;
    turn: {
        answer: string;
        source: string;
        receipt: string;
        memoReuse: boolean;
    };
    honestOpenNamed: ("chat-tips-sample-not-full-roster-linear" | "entangle-pairwise-consecutive-not-all-N-choose-2" | "residual:quantum-apps-monolith" | "physical-ftl-claim-stays-0" | "not-clay" | "not-physical-qubit-entanglement")[];
    qpuRequired: false;
    certified: false;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    pair: "pair/chat";
    dualPair: "chat/pair";
    pairs: readonly ["pair/chat", "chat/pair"];
    cli: string;
    route: string;
    statement: string;
    boundary: string;
};
export declare const pairChat: typeof pairsSentToChatEntangleByAlgebra;
export declare const chatPair: typeof pairsSentToChatEntangleByAlgebra;
/** Live chat turn — send pairs / entangle by algebra. */
export declare function pairsSentToChatEntangleByAlgebraTurn(prompt: string, matrix?: MindMatrix): {
    answer: string;
    source: string;
    grounded: boolean;
    service: {
        computes: boolean;
        pairsSentToChatEntangleByAlgebra: boolean;
        pairsSent: number;
        foldedCount: number;
        chatTips: ("combo/cover" | "pair/chat" | "tool/matrix" | "chat/ftl" | "commit/push" | "waves/build" | "folder/fractal" | "trans/any")[];
        chatOn: boolean;
        hologramChatOn: boolean;
        entangleByAlgebra: boolean;
        entangledCount: number;
        entangledSample: string[];
        hologramGrows: boolean;
        pairingOfPairs: boolean;
        hologramRoot: string;
        entangleRoot: string;
        turn: {
            answer: string;
            source: string;
            receipt: string;
            memoReuse: boolean;
        };
        honestOpenNamed: ("chat-tips-sample-not-full-roster-linear" | "entangle-pairwise-consecutive-not-all-N-choose-2" | "residual:quantum-apps-monolith" | "physical-ftl-claim-stays-0" | "not-clay" | "not-physical-qubit-entanglement")[];
        qpuRequired: false;
        certified: false;
        facets: {
            receipt: string;
            facet: string;
            on: boolean;
        }[];
        root: string;
        pair: "pair/chat";
        dualPair: "chat/pair";
        pairs: readonly ["pair/chat", "chat/pair"];
        cli: string;
        route: string;
        statement: string;
        boundary: string;
    };
    receipt: string;
};
/** npm run quantum:pair-chat */
export declare function runPairsSentToChatEntangleByAlgebraExit(_root?: string, _argv?: readonly string[]): number;
export declare const runPairChatExit: typeof runPairsSentToChatEntangleByAlgebraExit;
export declare const runChatPairExit: typeof runPairsSentToChatEntangleByAlgebraExit;
/**
 * matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves —
 * USER LAW: the matching pair immediately realise their entanglement in algebra
 * and develop the related solutions in chat brainstorming waves.
 *
 * Match = two-segment duals a/b ↔ b/a both in registry.
 * Immediate = trinity third computed in the same memoByRoot call (no deferred wait).
 * Related = registry pairs sharing a tip with a or b (discovered, not encoded soft lists).
 * Brainstorm = full roster batched into FREE_BITS×5 trinity waves · merkle root per batch · warm memo reuse.
 *
 * Pair: match/wave · dual wave/match · ONE CLI quantum:match-wave
 * Soft: pair/chat · chat/ftl · waves/build · tool/matrix · folder/fractal
 */
export declare function matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves(matrix?: MindMatrix): {
    computes: boolean;
    matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves: boolean;
    matchingOn: boolean;
    matchCount: number;
    immediatelyRealise: boolean;
    fullRosterOn: boolean;
    brainstormRosterCoverage: number;
    batchCount: number;
    brainstormWavesOn: boolean;
    developRelatedSolutions: boolean;
    sampleMatches: string[];
    brainstormSample: {
        batch: number;
        matchCount: number;
        relatedCount: number;
        memoReuse: boolean;
    }[];
    realiseRoot: string;
    brainstormRoot: string;
    honestOpenNamed: string[];
    qpuRequired: false;
    certified: false;
    facets: {
        receipt: string;
        facet: string;
        on: boolean;
    }[];
    root: string;
    pair: "match/wave";
    dualPair: "wave/match";
    pairs: readonly ["match/wave", "wave/match"];
    cli: string;
    route: string;
    statement: string;
    boundary: string;
};
export declare const matchWave: typeof matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves;
export declare const waveMatch: typeof matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves;
/** Live chat turn — match/wave brainstorm. */
export declare function matchingPairsImmediatelyRealiseEntanglementTurn(prompt: string, matrix?: MindMatrix): {
    answer: string;
    source: string;
    grounded: boolean;
    service: {
        computes: boolean;
        matchingPairsImmediatelyRealiseEntanglementAndBrainstormInChatWaves: boolean;
        matchingOn: boolean;
        matchCount: number;
        immediatelyRealise: boolean;
        fullRosterOn: boolean;
        brainstormRosterCoverage: number;
        batchCount: number;
        brainstormWavesOn: boolean;
        developRelatedSolutions: boolean;
        sampleMatches: string[];
        brainstormSample: {
            batch: number;
            matchCount: number;
            relatedCount: number;
            memoReuse: boolean;
        }[];
        realiseRoot: string;
        brainstormRoot: string;
        honestOpenNamed: string[];
        qpuRequired: false;
        certified: false;
        facets: {
            receipt: string;
            facet: string;
            on: boolean;
        }[];
        root: string;
        pair: "match/wave";
        dualPair: "wave/match";
        pairs: readonly ["match/wave", "wave/match"];
        cli: string;
        route: string;
        statement: string;
        boundary: string;
    };
    receipt: string;
};
/** npm run quantum:match-wave */
export declare function runMatchingPairsImmediatelyRealiseEntanglementExit(_root?: string, _argv?: readonly string[]): number;
export declare const runMatchWaveExit: typeof runMatchingPairsImmediatelyRealiseEntanglementExit;
export declare const runWaveMatchExit: typeof runMatchingPairsImmediatelyRealiseEntanglementExit;
/**
 * FAILOVER — one name, several candidates.
 *
 * Owner, 2026-12-07: "let this be functionality of mcp via the theorems". The rule is proved in
 * src/pair/lean/proofs/failover.lean on a model this file mirrors, and `verify:failover` holds this file to that model
 * on the table the Lean kernel decided. A candidate is anything that might answer for one name (a network address for a
 * host, a holder of a file); an attempt asks one candidate; an answer counts only when it is accepted (the certificate
 * names the host, the bytes match the digest). The verdict is true, false or null — never anything else.
 */
/** @rosetta ✦₃ · Thunder · arousing (a candidate that was tried and did not give an accepted answer, with why) */
export type FailoverRefusal<A> = {
    readonly candidate: A;
    readonly reason: string;
};
/** @rosetta ✦₃ · Thunder · arousing (the candidate that answered with what it said, and every candidate refused before it) */
export type FailoverOutcome<A, B> = {
    readonly chosen: {
        readonly candidate: A;
        readonly answer: B;
    } | null;
    readonly refused: readonly FailoverRefusal<A>[];
};
/** @rosetta ✦₃ · Thunder · arousing (try the candidates in order: the first accepted answer is returned, every one before it is refused) */
export declare function resolveAcross<A, B>(candidates: readonly A[], attempt: (candidate: A) => B | null | Promise<B | null>, accepts: (answer: B) => boolean | Promise<boolean>): Promise<FailoverOutcome<A, B>>;
/** @rosetta ✦₃ · Thunder · arousing (true: a verified answer · false: every candidate tried was refused · null: nothing was tried) */
export declare function failoverVerdict<A, B>(outcome: FailoverOutcome<A, B>): boolean | null;
/** @rosetta ✦₃ · Thunder · arousing (one network address a name might answer at, and the source that named it) */
export type AddressCandidate = {
    readonly address: string;
    readonly source: string;
};
/** @rosetta ✦₃ · Thunder · arousing (a source of addresses for a host: the system resolver, a DNS-over-HTTPS resolver, a resolver asked from another vantage) */
export type AddressSource = {
    readonly name: string;
    readonly resolve: (host: string) => Promise<readonly string[]>;
};
/** @rosetta ✦₃ · Thunder · arousing (what one address said: the status, the body, and whether TLS verified the certificate for the name) */
export type AddressAnswer = {
    readonly status: number;
    readonly body: string;
    readonly authorized: boolean;
    readonly location?: string | null;
};
/** @rosetta ✦₃ · Thunder · arousing (every address the sources name for a host, in source order, each once, with the sources that failed) */
export declare function addressCandidates(host: string, sources: readonly AddressSource[]): Promise<{
    readonly candidates: readonly AddressCandidate[];
    readonly failedSources: readonly FailoverRefusal<string>[];
}>;
/** @rosetta ✦₃ · Thunder · arousing (an IPv4 or IPv6 address as written — a name, an alias or junk is not one) */
export declare function isIpAddress(text: string): boolean;
/** @rosetta ✦₃ · Thunder · arousing (read one https URL across the addresses of its host: the first address TLS verifies for the name answers) */
export declare function readAcross(url: string, candidates: readonly AddressCandidate[], ask: (url: URL, address: string) => Promise<AddressAnswer | null>): Promise<FailoverOutcome<AddressCandidate, AddressAnswer>>;
/** @rosetta ✦₃ · Thunder · arousing (the system resolver: what this machine would connect to on its own) */
export declare function systemResolverSource(): AddressSource;
/** @rosetta ✦₃ · Thunder · arousing (a DNS-over-HTTPS resolver, optionally asked how the name resolves from another network) */
export declare function dohSource(resolver: {
    readonly name: string;
    readonly endpoint: string;
}, vantage?: string): AddressSource;
/** @rosetta ✦₃ · Thunder · arousing (the resolvers asked besides the system one) */
export declare const FAILOVER_RESOLVERS: readonly [{
    readonly name: "cloudflare-dns.com";
    readonly endpoint: "https://cloudflare-dns.com/dns-query";
}, {
    readonly name: "dns.google";
    readonly endpoint: "https://dns.google/resolve";
}];
/**
 * WHERE ELSE TO ASK FROM. A host served from several regions answers a resolver with the addresses nearest the asker,
 * so asking from one place names one region. These are networks in different regions, used only as the place the
 * question is asked from (EDNS client subnet): nothing connects to them, and they are a policy typed here — measured on
 * 2026-12-07 to lead one host to address pools in different regions, which is all a vantage is for. The host's own
 * addresses are never typed: they are whatever the resolvers answer, and TLS decides whether one speaks for the name.
 * `--vantage=<subnet>` on the read adds more.
 */
/** @rosetta ✦₃ · Thunder · arousing (the networks a name is also resolved from — a policy, never an address of the host) */
export declare const FAILOVER_VANTAGES: readonly ["8.8.8.0/24", "8.8.4.0/24", "128.32.0.0/24", "202.12.27.0/24", "200.160.0.0/24", "196.216.2.0/24", "203.119.86.0/24"];
/** @rosetta ✦₃ · Thunder · arousing (how long a resolver and an address are each given to answer) */
export declare const FAILOVER_RESOLVE_MS = 6000;
/** @rosetta ✦₃ · Thunder · arousing (how long one address is given to answer before the next is tried) */
export declare const FAILOVER_ANSWER_MS = 8000;
/** @rosetta ✦₃ · Thunder · arousing (the most bytes of a body that are kept) */
export declare const FAILOVER_BODY_BYTES = 2000000;
/** @rosetta ✦₃ · Thunder · arousing (the most bytes of a body the read prints unless told otherwise) */
export declare const FAILOVER_PRINT_BYTES = 4000;
/** @rosetta ✦₃ · Thunder · arousing (the order addresses are sought in: this machine first, then other resolvers, then other vantages — the order is the policy) */
export declare function defaultAddressSources(moreVantages?: readonly string[]): AddressSource[];
/**
 * ASK ONE ADDRESS, BY NAME. The request is for the URL as written — the host header and the TLS server name stay the
 * name — and only the socket's destination is pinned to the address. Node verifies the certificate against that name
 * before any byte of the request is sent; this function has no option that changes that, and verify:failover refuses
 * the file if one appears. Reads only: the method is GET and there is no body.
 */
/** @rosetta ✦₃ · Thunder · arousing (GET one https URL from one address of its host, the certificate checked against the name) */
export declare function askAddress(timeoutMs?: number, headers?: Readonly<Record<string, string>>): (url: URL, address: string) => Promise<AddressAnswer | null>;
/** @rosetta ✦₃ · Thunder · arousing (the hosts a credential may be sent to, each with the local command that prints it — no other host ever receives one) */
export declare const FAILOVER_CREDENTIALS: Readonly<Record<string, {
    readonly command: string;
    readonly args: readonly string[];
    readonly header: string;
    readonly scheme: string;
}>>;
/** @rosetta ✦₃ · Thunder · arousing (the credential header for a host on the list, read from its own command; any other host is refused before the command runs) */
export declare function credentialHeaders(host: string, read: (command: string, args: readonly string[]) => string): Record<string, string>;
/**
 * READ ONE URL THROUGH THE MCP DOOR — `run_export src/pair/enforcement/index.ts runFailoverReadExit <url>`.
 * Prints which address answered, which were refused and why, which sources failed, and the body. Flags: --timeout=<ms>
 * per address, --max=<bytes> of body printed, --vantage=<subnet> to also resolve the name as seen from there, --out=<file>
 * to write the whole body to a file instead of printing it, --auth to send the host's own credential (only a host in
 * FAILOVER_CREDENTIALS has one; it is read from that host's command, sent after TLS has verified the name, never printed).
 * A redirect is reported as `location` and not followed: the next read is the caller's, to a host it can see. Exit 0 when the verdict is true, 1 when false, 2 when null.
 */
/** @rosetta ✦₃ · Thunder · arousing (read one https URL across every address the resolvers name for its host, and say which answered) */
export declare function runFailoverReadExit(_root?: string, argv?: readonly string[]): Promise<number>;
/** @rosetta ✦₃ · Thunder · arousing (the spec of resolveAcross: every case names the law of failover.lean it exercises) */
export declare function runFailoverSpecExit(_root?: string, _argv?: readonly string[]): Promise<number>;
