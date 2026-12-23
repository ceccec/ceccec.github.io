/**
 * WHAT MAY BE CLAIMED IS WHAT NOTHING ELSE ALREADY SAYS — AND THAT IS A MEASUREMENT.
 *
 * The instruction was to claim everything without DOI'd prior art. Measured first, because the
 * rule and the corpus disagree: of the 761 rows in THEOREM_ATOM_SEED, ZERO carry a DOI. Applying
 * the rule literally would claim priority over Tsirelson's bound, the no-cloning theorem,
 * Hong–Ou–Mandel bunching, GHZ–Mermin, the bit-flip code, genus-2 homology and the Minkowski
 * signature — every one of them published decades before this corpus, and several of them named
 * in the corpus's own prose as decoded, not discovered. A claim like that is the defect this
 * repository exists to refuse: an assertion standing where a measurement belongs.
 *
 * So the ledger is built the other way round, and the DEFAULT IS NOT TO CLAIM. Every theorem atom
 * falls into exactly one bucket:
 *
 *   attributed    — it names a DOI, an eponym, or a standards body. Prior art exists; no claim.
 *   unclassified  — it names nothing external YET. NOT a claim: an unanswered question.
 *   claimed       — a human has recorded that a search found no prior art, and it is claimed
 *                   over the EXPRESSION, dated by the deposit, never over the mathematics.
 *
 * The ratchet runs on `unclassified`, downward. A wave may move a row to attributed by finding
 * the citation, or to claimed by recording the search — but the count of unexamined rows may
 * never rise, and nothing is claimed by default or by silence.
 */

import { ratchet, everyRatchet, decided } from './status.ts'
import { THEOREM_ATOM_SEED } from '../../src/4/6/index.ts'

/** A DOI, in the ISO 26324 form the enforcement gate already validates. */
const DOI = /10\.\d{4,9}\/[^\s'"`,;)\]]+/

/**
 * Named results that exist outside this corpus. An eponym or a standards token IS prior art
 * whether or not a DOI was written beside it, and this list is what stops a blanket claim. It is
 * an AXIOM, not a theorem: it is enumerated here rather than derived, and it fails SAFE — a name
 * added to it can only move a row out of the claimable set, never into it.
 *
 * WHICH MEANS A BARE ORDINARY WORD IN THIS LIST IS A STANDING MISATTRIBUTION. `Cover` was here for
 * Thomas Cover, of Cover & Thomas — and "cover" is ordinary English. It fired on nineteen rows, and all
 * nineteen were the common word: "Coverage covered=10 partial=10 gap=6", "the 56 spreads exact-cover
 * the 35 lines", "provedBy coverage 623/623", "covering all 32²=1024 directional pairwise pairs". Not
 * one of them referenced information theory. Nineteen of the author's own rows were recorded as another
 * person's prior art because they contain the word "cover", and a citation stops anyone looking.
 *
 * AND `ISO` WAS THE SAME DEFECT, UNNOTICED BECAUSE IT IS NOT AN ORDINARY ENGLISH WORD — it is an ordinary
 * scientific PREFIX. The alternation carried no trailing boundary, so /\bISO/i matched the start of
 * isomorphic, isomorphism, isometry, isotropy, isotropic, isobaric, isolated and isopsephy. Twenty-four
 * pattern-attributed rows matched the token and SEVENTEEN matched it only as a prefix — nine of them
 * group-theory isomorphisms, the author's own results filed as International Organization for
 * Standardization prior art. Checked against the other acronyms in this list the same way: IEC, RFC, AES
 * and RSA have ZERO prefix-only matches, so only this one needed the boundary. The fourteen rows for which
 * ISO was the ONLY trigger were then searched rather than dropped into `unclassified`, because this file
 * refuses to free a row without accounting for it — see the 2026-09-28 batch in PRIOR_ART_SEARCHED.
 * So the entry now requires the citation form the man is actually named by. Tightening an entry moves
 * rows INTO the claimable set, which is the unsafe direction — so it is done only on inspection of
 * every row the token touched, never on the shape of the word. Checked the same way and KEPT as
 * genuine: Bell (Bell state, Bell bounds, Bell numbers), Simon (Simon's algorithm), Church
 * (Church-Turing-Deutsch), stabilis (orbit-stabiliser, stabiliser codes), Born (the Born rule).
 */
const EXTERNAL = /\b(Tsirelson|Pauli|no-cloning|Hong[–-]Ou[–-]Mandel|GHZ|Mermin|Hopfield|Perelman|Ricci|Bell|CHSH|Grover|Shor|Deutsch|Jozsa|Simon|Born|Merkle|FNV|SHA-?\d|AES|RSA|Diffie|Hellman|Euler|Fibonacci|Riemann|Hodge|Poincar|Navier|Stokes|Yang|Mills|Birch|Swinnerton|Noether|Galois|Fourier|Laplace|Gauss|Newton|Planck|Schr[oö]dinger|Heisenberg|Dirac|Maxwell|Boltzmann|Shannon|Turing|Church|Kolmogorov|Nyquist|Chebyshev|Hamming|Reed[- ]Solomon|Lagrange|Jacobi|Hilbert|Banach|Cantor|Zeno|Meeus|CODATA|NIST|FIPS|ISO\b|IEC|RFC|IEEE|Nobel|BM25|Okapi|Cover\\s*(&|and|\\u2013|-)\\s*Thomas|Thomas\\s+Cover|Gardner|Wootters|Zurek|Clay|Millennium|Mathlib|Lean|Minkowski|genus-2|homology|Betti|Ricci|so\(\d\)|ℤ\/\d|n-ball|n-cube|bit-flip|phase-flip|stabilis|Hadamard|Toffoli|CNOT|Bloch|Wigner|Lindblad|Virasoro|Hurwitz|T-duality|Golod|Shafarevich|I Ching|Ifá|Glagolitic|tarot|mala|Hz)/i

/**
 * A PRIZE IS NOT A RESULT. NEITHER IS A UNIT, NOR THE NAME OF A FIELD.
 *
 * EXTERNAL answers one question — does this row name something that exists outside the corpus — and that is
 * the right question for a DOI or an author. It is the wrong question for some of its own tokens. `Clay` and
 * `Millennium` name a PRIZE, `Nobel` another; `Hz` is a UNIT; `homology`, `genus-2`, `Betti`, `n-ball`,
 * `n-cube`, `bit-flip`, `phase-flip`, `stabilis`, `no-cloning`, `T-duality` and `CNOT` are the vocabulary of
 * fields, not authored results. A row mentioning the Clay prize is not thereby a restatement of anyone's
 * theorem; a row measuring something in hertz has not been published by the SI.
 *
 * Measured over the 260 rows attributed by pattern: 23 rest ONLY on a prize or institution, 12 only on a bare
 * technical term, 3 only on a unit. Thirty-eight rows are filed as "prior art exists" on a basis that cannot
 * establish it. That is the ISO defect one level up — there the token matched the wrong STRING, here it
 * answers the wrong QUESTION — and it is the same direction of harm, since `attributed` reads as prior art
 * exists and a citation stops anyone looking.
 *
 * WHY A COUNT AND NOT A PURGE. Freeing a row from `attributed` costs a search or a declaration, by this
 * file's own law — the only ways down from unclassified-undeclared. Thirty-eight of those is a wave, not an
 * edit, so the finding is recorded as a floor that falls as the rows are searched rather than acted on
 * silently. The tokens stay in EXTERNAL meanwhile: leaving a row attributed is the safe direction, and
 * removing a token would move rows toward claimable, which this file does only on inspection.
 *
 * DERIVED, NOT A SECOND LIST. A row counts here when EXTERNAL matches it, no DOI is present, and removing
 * these tokens from its text makes EXTERNAL stop matching — so the non-result token was its ONLY basis. No
 * roster of "real" names is maintained anywhere, which is what keeps this from drifting out of step.
 */
const NON_RESULT = /\b(Clay|Millennium|Nobel|Hz|genus-2|homology|Betti|n-ball|n-cube|bit-flip|phase-flip|stabilis|no-cloning|T-duality|CNOT)\b/gi

export function attributedOnANonResult(): string[] {
  const rows = THEOREM_ATOM_SEED as readonly { theorem?: string; states?: string; algebraicStatement?: string }[]
  const searched = new Set(PRIOR_ART_SEARCHED.map((r) => r.theorem))
  const out: string[] = []
  for (const r of rows) {
    const name = String(r.theorem ?? '')
    if (searched.has(name)) continue // a performed search outranks the pattern, in both directions
    const text = `${name} ${r.states ?? ''} ${r.algebraicStatement ?? ''}`
    if (DOI.test(text) || !EXTERNAL.test(text)) continue
    if (!EXTERNAL.test(text.replace(NON_RESULT, ' '))) out.push(name)
  }
  return out
}

/**
 * THE SEARCHES ACTUALLY PERFORMED, one row per search, with what was looked for and what came back.
 *
 * `found` is the citation a search returned, or null for a search that returned nothing. Both are
 * results; only the second can lead to a claim, and neither can be inferred from silence. A row that
 * is not in this list has not been searched and stays `unclassified` — the default is never a claim
 * and never an attribution.
 *
 * Recorded 2026-09-04, by web search, a bounded batch. All eight returned prior art, so all eight are
 * ATTRIBUTED and none is claimed: these are standard results with clear priority and none of them is
 * this corpus's. That is the expected shape for the world-subject rows — the ledger exists to find the
 * few that are not, and it will not find them by guessing.
 */
export const PRIOR_ART_SEARCHED: readonly {
  readonly theorem: string
  readonly searched: string
  readonly when: string
  readonly found: string | null
  /** Scopes the search to one Lean file. Several files share a theorem title — `Sigma is an
   *  involution` is σ(s)=1−s in riemann.lean, σ(s)=2−s in bsd.lean and conjugation in hodge.lean —
   *  and each is a different statement with different prior art. Unscoped searches match by title. */
  readonly leanFile?: string
}[] = [
  // ── CLAIM UNCLAIMED, second pass, 2026-09-21. `Cover` was in the eponym axiom for Thomas Cover, and
  // "cover" is ordinary English: it had attributed nineteen rows, every one of them on the common word
  // ("Coverage covered=10", "exact-cover the 35 lines", "provedBy coverage 623/623"). The entry now
  // requires the citation form, which freed eighteen rows to `unclassified` — nothing external named
  // YET, which is an open question and not a claim. These are the queries that answered it.
  //
  // Sixteen returned nothing stating the expression: Socratic Ignorance and Platonic Knowledge,
  // R-diagonal pairs as free off-diagonal compressions, the postsynaptic targets of olfactory neurons,
  // an R package for Singapore government APIs. Those are claimed. Two returned the real thing, and are
  // attributed with what the query found.
  // ── SEARCHED 2026-09-28, the circus pair. Both registered the same day they were proven, so neither sat in
  // `unclassified` waiting for a ledger pass. The averaging theorem has a clean single attribution; the statics
  // half is textbook with no originator to name, which is recorded as such rather than left blank.
  { theorem: 'one remainder sequence is six disciplines',
    searched: 'Euclid algorithm as continued fractions, Routh array as Euclidean remainder sequence, Cauer ladder, Euclidean rhythm, Sturmian word, Bresenham',
    when: '2026-09-28', found: 'EACH LEG IS CREDITED AND THE ROW ADDS NONE OF THEM. The control-and-filter leg is Bistritz, Z-domain continued fraction expansions for stable discrete systems polynomials, IEEE Transactions on Circuits and Systems CAS-32 (1985) 1162-1166, doi:10.1109/tcs.1985.1085629 (https://doi.org/10.1109/tcs.1985.1085629), whose introduction states plainly that the Routh method may be looked upon as Euclid applied to the even and odd parts and is recognised as the Cauer continued-fraction expansion. The rhythm leg is Toussaint, The Euclidean algorithm generates traditional musical rhythms, Proc. BRIDGES 2005, 47-56 (https://archive.bridgesmathart.org/2005/bridges2005-47.html), and the maximally-even formulation is Clough and Douthett, Maximally Even Sets, Journal of Music Theory 35 (1991) 93-173. Best rational approximation is Lagrange and is classical. A CORRECTED CITATION SITS IN THIS ROW: the DOI that came to mind for Bistritz, 10.1109/TCS.1985.1085661, RESOLVES to a different paper entirely - A general family of multivariable digital lattice filters - and the right one was found through Crossref with matching title, pages and month. NO PRIORITY IS CLAIMED. I searched for a source stating the assembled identity and did not find one; not finding a source is a limit on the search, not evidence of novelty.' },
  { theorem: 'the circle of fifths does not close',
    searched: 'Pythagorean comma, twelve fifths against seven octaves, equal temperament fifth deviation',
    when: '2026-09-28', found: 'CLASSICAL AND UNATTRIBUTABLE TO ONE AUTHOR. The comma 531441/524288 is ancient and appears throughout the tuning literature; the row computes it rather than citing it, which is the honest form for an arithmetic fact of this age. Reference for the modern treatment: Barbour, Tuning and Temperament: A Historical Survey (1951), https://archive.org/details/tuningtemperamen0000barb (opened and confirmed to resolve). No originator is credited because none can be, and the row makes no claim about who first wrote the ratio down.' },
  { theorem: 'the Gregorian calendar is not a best rational approximation',
    searched: 'Gregorian intercalation 97/400, 31/128 rule, continued fraction convergents of the tropical year',
    when: '2026-09-28', found: 'THE 128-YEAR RULE IS DOCUMENTED AND OLDER THAN THIS ROW. Richards, Mapping Time: The Calendar and its History, Oxford University Press (1998), https://openlibrary.org/works/OL1906727W (opened and confirmed to resolve; the archive.org copy I reached for first, mappingtimecalen0000rich, returns 404 and is not cited), covers intercalation cycles including the 128-year rule; the 33-year Persian (Jalali) cycle is likewise historical. What this row contributes is the exhaustive search below denominator 400 and the count of 49 strictly better rules, which is a measurement rather than a discovery. The claim that 97/400 is NOT a convergent is arithmetic and checkable in one line. NO PRIORITY IS CLAIMED. I searched for a source stating the assembled identity and did not find one; not finding a source is a limit on the search, not evidence of novelty.' },
  { theorem: 'Lyndon words are irreducible polynomials are free-Lie dimensions',
    searched: 'Lyndon words, irreducible polynomials over GF(2), Witt formula, necklace counting, free Lie algebra dimension',
    when: '2026-09-28', found: 'FULLY COVERED, AND THE ROW CLAIMS NONE OF THE MATHEMATICS. Metropolis and Rota, Witt vectors and the algebra of necklaces, Advances in Mathematics 50 (1983) 95-125, doi:10.1016/0001-8708(83)90035-X (https://doi.org/10.1016/0001-8708(83)90035-X). OEIS A001037 (https://oeis.org/A001037) states all three readings in its own title - degree-n irreducible polynomials over GF(2), n-bead necklaces with primitive period n, and binary Lyndon words - so the identity is not merely known, it is indexed. The row verifies it against brute-force enumeration and exhibits the aperiodicity failure; it extends nothing.' },
  { theorem: 'Hardy-Weinberg equilibrium is the law of mass action',
    searched: 'Hardy-Weinberg equilibrium as mass action, equilibrium constant 4, genotype frequencies as a chemical equilibrium',
    when: '2026-09-28', found: 'BOTH SIDES ARE CLASSICAL AND BOTH ARE CREDITED. Hardy, Mendelian Proportions in a Mixed Population, Science 28 (1908) 49-50, doi:10.1126/science.28.706.49; Weinberg, Ueber den Nachweis der Vererbung beim Menschen, Jahreshefte des Vereins fuer vaterlaendische Naturkunde in Wuerttemberg 64 (1908) 369-382. The law of mass action is Guldberg and Waage (1864). NO PRIORITY IS CLAIMED FOR THE EQUIVALENCE. I searched for a source stating it and did not find one; not finding a source is a limit on the search, not evidence of novelty, and this row reports a composition of two cited results.' },
  { theorem: 'the antitrust merger rule is the heterozygote term',
    searched: 'Herfindahl-Hirschman index change on merger, 2 s_i s_j, relation to heterozygosity and to Simpson diversity',
    when: '2026-09-28', found: 'THE COMPONENTS ARE CREDITED AND THE ROW ADDS NONE OF THEM. The index is Hirschman, The Paternity of an Index, American Economic Review 54 (1964) 761, with Herfindahl (1950); the delta-HHI = 2 s_i s_j rule is standard in the US Horizontal Merger Guidelines. The same expression as a diversity measure is Simpson, Measurement of Diversity, Nature 163 (1949) 688, doi:10.1038/163688a0, and as a genotype frequency it is Hardy-Weinberg (above). NO PRIORITY IS CLAIMED FOR THE EQUIVALENCE. I searched for a source stating it and did not find one; not finding a source is a limit on the search, not evidence of novelty, and this row reports a composition of two cited results.' },
  { theorem: 'four paradoxes are one size-biased formula',
    searched: 'friendship paradox, class-size paradox, inspection paradox, length-biased sampling, size-biased distribution mu(1+CV^2)',
    when: '2026-09-28', found: 'FULLY COVERED BY THE LITERATURE AND THE ROW CLAIMS NOTHING BEYOND IT. Feld, Why Your Friends Have More Friends Than You Do, American Journal of Sociology 96 (1991) 1464-1477, doi:10.1086/229693 states the network case; the size-biased distribution and its mean E[X^2]/E[X] are standard in sampling theory, where the equality case Var = 0 is elementary. The row verifies the shared form computationally; it does not extend it.' },
  { theorem: 'a population\'s growth rate is a bond\'s yield and its generation time is Macaulay duration',
    searched: 'Euler-Lotka equation as an internal rate of return, generation time as Macaulay duration, discounted renewal equation',
    when: '2026-09-28', found: 'BOTH HALVES ARE CLASSICAL AND SEPARATELY CREDITED. The renewal equation is Sharpe and Lotka, A problem in age-distribution, The London, Edinburgh and Dublin Philosophical Magazine 21 (1911) 435-438, doi:10.1080/14786440408637050 (https://doi.org/10.1080/14786440408637050), after Euler (1760); the duration is Macaulay, Some Theoretical Problems Suggested by the Movements of Interest Rates, Bond Yields and Stock Prices in the United States since 1856, NBER (1938), https://www.nber.org/books/maca38-1. BOTH ADDRESSES WERE OPENED RATHER THAN ASSERTED: a first candidate DOI for the Lotka paper, 10.1080/14786440308637241, did NOT resolve and was discarded, and the NBER books-and-chapters URL returns 404 while /books/maca38-1 returns 200. NO PRIORITY IS CLAIMED FOR THE EQUIVALENCE. I searched for a source stating it and did not find one; not finding a source is a limit on the search, not evidence of novelty, and this row reports a composition of two cited results.' },
  { theorem: 'Little\'s law is an accounting identity rather than a statistical one',
    searched: 'Little\'s law pathwise proof, sample-path L = lambda W, no stationarity required',
    when: '2026-09-28', found: 'THE PATHWISE FORM IS EXACTLY THE CITATION, so this row extends nothing. Little, A Proof for the Queuing Formula L = lambda W, Operations Research 9 (1961) 383-387, doi:10.1287/opre.9.3.383; and decisively Stidham, A Last Word on L = lambda W, Operations Research 22 (1974) 417-421, doi:10.1287/opre.22.2.417, which is the sample-path statement this row verifies. What the row contributes is the measurement, including the censored-cohort failure mode.' },
  { theorem: 'the altimeter setting and the sea-level pressure are one field read through two profiles',
    searched: 'altimeter setting formula, station pressure reduction, sea level pressure reduction algorithm, whether the two published NWS worksheets compose',
    when: '2026-09-28', found: 'THE FORMULAS ARE THE NWS\u2019S OWN, read from the agency\u2019s published worksheets rather than from recall: Altimeter Setting (https://www.weather.gov/media/epz/wxcalc/altimeterSetting.pdf) and Station Pressure (https://www.weather.gov/media/epz/wxcalc/stationPressure.pdf), the wxcalc reference sheets of NWS El Paso. Every constant this row uses \u2014 0.190284, 5.2561, 1013.25, 0.0065, 288 and the 0.3 mb offset \u2014 is theirs and is ledgered to them. WHAT THE SEARCH DID NOT FIND, stated as a limit on the search rather than as a claim of novelty: the sea-level pressure reduction the barometer actually uses is in NONE of the keyless sources \u2014 wxcalc publishes eighteen sheets and no sea-level-pressure sheet, the ASOS User\u2019s Manual (https://www.weather.gov/media/asos/aum-toc.pdf) specifies how SLP is REPORTED and not how it is computed, and NWS directive 10-1302 does not carry it; FMH-1 refuses a keyless fetch with HTTP 403. I did NOT run a literature search asking whether anyone has previously published that these two worksheets fail to compose, so this row claims no priority on that observation \u2014 it reports a composition of two cited formulas and the arithmetic of their disagreement.' },
  { theorem: 'a cross-domain identity search must be guarded or it returns artefacts',
    searched: 'multiple comparisons, spurious correlation in large search spaces, data leakage, cross-validation, vacuous truth, measurement resolution',
    when: '2026-09-28', found: 'EVERY ONE OF THE FOUR LAWS IS STANDARD AND IS CREDITED, so this row adds no mathematics. Hold-out validation is Stone, Cross-Validatory Choice and Assessment of Statistical Predictions, J. Royal Statistical Society B 36 (1974) 111\u2013147, doi:10.1111/j.2517-6161.1974.tb00994.x. The failure mode where the split cannot refute what it was fitted on is the leakage literature: Kaufman, Rosset, Perlich & Stitelman, Leakage in Data Mining: Formulation, Detection, and Avoidance, ACM TKDD 6:4 (2012), doi:10.1145/2382577.2382579. Searching many pairs and reporting whatever survives is multiplicity, Benjamini & Hochberg, Controlling the False Discovery Rate, JRSS B 57 (1995) 289\u2013300, doi:10.1111/j.2517-6161.1995.tb02031.x. Vacuous truth \u2014 a conjunction over the empty set \u2014 is classical logic with no originator to credit. WHAT IS THIS ROW\u2019S OWN is not the laws but the MEASUREMENT of them failing in one concrete search: 362 surviving \u201claws\u201d on the first run, all one artefact; 17 on the second, all degenerate; and the counts a corrected instrument reports instead.' },
  { theorem: 'siteswap average is the ball count',
    searched: 'siteswap averaging theorem, number of balls equals the average of the throws',
    when: '2026-09-28', found: 'THE AVERAGING THEOREM IS BUHLER, EISENBUD, GRAHAM & WRIGHT — Juggling Drops and Descents, American Mathematical Monthly 101 (1994) 507–519, doi:10.1080/00029890.1994.11996984 (https://www.tandfonline.com/doi/abs/10.1080/00029890.1994.11996984). They formalised juggling patterns as permutations of the integers, gave the validity condition this row uses, and introduced N(b,n) counting periodic patterns with n beats and b balls. The averaging statement itself — in a non-multiplex siteswap the average IS the ball count — is standard and stated plainly at https://en.wikipedia.org/wiki/Siteswap . NOT Shannon: Shannon\'s juggling theorem is (F+D)/(V+D) = B/H over dwell, flight and vacant times with B balls and H hands (http://lkozma.net/blog/shannons-juggling-theorem.html), a different result about TIMING rather than about which sequences are juggleable, and conflating the two was an error corrected here.' },
  { theorem: 'the first moment vanishes exactly at balance',
    searched: 'rotational equilibrium first moment zero, centre of mass over pivot, moment of inertia of a balance pole',
    when: '2026-09-28', found: 'ELEMENTARY STATICS WITH NO SINGLE ORIGINATOR, which is why this row carries reference addresses and not an author. Rotational equilibrium requires the net torque to vanish, Στ = 0, and for parallel weights that is Σ mᵢrᵢ = 0 about the pivot — the definition of the centre of mass lying over it (https://en.wikipedia.org/wiki/Torque and https://en.wikipedia.org/wiki/Center_of_mass). The pole half is the parallel-axis contribution 2md² to the moment of inertia, with α = τ/I (https://en.wikipedia.org/wiki/Moment_of_inertia). Archimedes has the law of the lever, which is the same first moment, but the modern formulation is textbook rather than attributable to him.' },
  // ── SEARCHED 2026-09-28. Fourteen rows that the ISO word-boundary fix would otherwise have dropped into
  // `unclassified`. This file refuses to free a row without accounting for it — the only ways down from
  // unclassified-undeclared are to search a row and move it, or to declare it and say what you looked at — so
  // each was searched and each carries what came back. Eight are classical mathematics and returned clean
  // citations; six are corpus-subject rows where the search attributes the CONCEPT and explicitly does not
  // attribute the row's mechanism, which is what the coverage verdicts beside them record.
  //
  // A THIRTEENTH TITLE THAT UNDER-CREDITS, and the starkest kind: "Chinese Remainder Theorem" names a NATION
  // while its two authors go unnamed — Sun Zi stated the special case in the Sunzi Suanjing (3rd–5th c. CE) and
  // Qin Jiushao gave the first full proof in 1247. Dickson coined the name only in 1926.
  //
  // AN EXTERNAL COMPARATOR WORTH KEEPING: the Mathlib4 theorem dependency graph publishes 43138 isolated nodes
  // out of 137046 — about 32 percent. This corpus's own crosslink rows count 121 isolated. Theorem-graph
  // isolation is not a defect peculiar to here; it is the documented normal state of such graphs.
  { theorem: 'PSL(2,7) is simple and matches GL(3,2)',
    searched: 'exceptional isomorphisms of small simple groups: PSL(2,7), GL(3,2), PSL(3,2)',
    when: '2026-09-28', found: 'PSL(2,7) ≅ PSL(3,2), the second-smallest nonabelian simple group, order 168 — and GL(3,2) = PSL(3,2) over 𝔽₂, where every determinant is 1 and the centre is trivial, so the row’s GL and the literature’s PSL name one group. A dedicated expository note exists: Brown, Why is PSL(2,7) ≅ GL(3,2)? (https://personal.math.vt.edu/brown/doc/PSL(2,7)_GL(3,2).pdf), and https://en.wikipedia.org/wiki/Exceptional_isomorphism' },
  { theorem: 'the exceptional triple A₅ ≅ PSL(2,5) ≅ PSL(2,4)',
    searched: 'exceptional isomorphisms A5, PSL(2,4), PSL(2,5)',
    when: '2026-09-28', found: 'PSL(2,4) ≅ PSL(2,5) ≅ A₅, the smallest nonabelian simple group, order 60 — the row’s triple exactly, listed among the exceptional isomorphisms between the alternating groups and the projective special linear series (https://en.wikipedia.org/wiki/Exceptional_isomorphism and https://en.wikipedia.org/wiki/Exceptional_isomorphisms_of_classical_groups)' },
  { theorem: 'PSL(2,9) matches A₆',
    searched: 'exceptional isomorphism PSL(2,9) and A6',
    when: '2026-09-28', found: 'PSL(2,9) ≅ A₆, and also ≅ Sp₄(2)′ — one of the coincidences between the alternating groups and small groups of Lie type, which occur because constructions that differ in general become equivalent at low rank (https://en.wikipedia.org/wiki/Exceptional_isomorphisms_of_classical_groups)' },
  { theorem: 'A₄ matches PSL(2,3)',
    searched: 'A4 isomorphic to PSL(2,3), order 12',
    when: '2026-09-28', found: 'PSL(2,3) ≅ A₄, order 12 — the projective special linear group of degree two over 𝔽₃. Groupprops carries it as a named result with proof: https://groupprops.subwiki.org/wiki/PSL(2,3)_is_isomorphic_to_A4 . Note A₄ is NOT simple, so this coincidence sits outside the simple-group lists and needed its own query.' },
  { theorem: 'A₈ matches GL(4,2)',
    searched: 'exceptional isomorphism A8 PSL(4,2) GL(4,2)',
    when: '2026-09-28', found: 'A₈ ≅ PSL(4,2), and also ≅ O₆⁺(2)′. As with GL(3,2), over 𝔽₂ the general linear, special linear and projective special linear groups coincide, so the row’s GL(4,2) is the literature’s PSL(4,2) (https://en.wikipedia.org/wiki/Exceptional_isomorphisms_of_classical_groups)' },
  { theorem: 'Petersen is the unique (3,5)-cage',
    searched: 'Petersen graph unique (3,5)-cage, smallest cubic graph of girth 5',
    when: '2026-09-28', found: 'The Petersen graph is the unique (3,5)-cage — the cubic graph on 10 vertices and 15 edges, the smallest cubic graph of girth 5, with diameter 2, chromatic number 3 and edge chromatic number 4 (https://mathworld.wolfram.com/PetersenGraph.html). HONEST LIMIT OF THIS SEARCH: the uniqueness is standard and stated plainly, but no originator was confirmed — the query returned no attribution for who first proved it, so none is recorded here.' },
  { theorem: 'Chinese Remainder Theorem',
    searched: 'Chinese Remainder Theorem origin, Sun Zi Suanjing, Qin Jiushao 1247',
    when: '2026-09-28', found: 'THE NAME CREDITS A NATION AND NOT ITS TWO AUTHORS. The first known statement is Sun Zi’s, in the Sunzi Suanjing (3rd–5th century CE), as the special case x ≡ 2 (mod 3), 3 (mod 5), 2 (mod 7) with solution 23. The first FULL version with proof is Qin Jiushao’s, in the Mathematical Treatise in Nine Sections (1247), by the method he called DaYan aggregation. The name “Chinese Remainder Theorem” is itself recent: Dickson (1926) is the first recorded use. See Shen Kangsheng, Historical Development of the Chinese Remainder Theorem (https://people.math.harvard.edu/~knill/crt/lib/Kangsheng.pdf) and https://en.wikipedia.org/wiki/Chinese_remainder_theorem' },
  { theorem: 'exactly two groups of order p² (from order-p²-abelian)',
    searched: 'groups of order p squared are abelian, exactly two up to isomorphism',
    when: '2026-09-28', found: 'For every prime p, every group of order p² is abelian and there are exactly TWO up to isomorphism: the cyclic ℤ/p² and the elementary abelian ℤ/p × ℤ/p — the row’s claim in full. Conrad, Groups of order p² (https://kconrad.math.uconn.edu/blurbs/grouptheory/groupsp2.pdf); the abelian half also at https://proofwiki.org/wiki/Group_of_Order_Prime_Squared_is_Abelian' },
  { theorem: 'Axioms become theorems',
    searched: 'an axiom in one axiomatization is a theorem in another, axiom/theorem interchangeability',
    when: '2026-09-28', found: 'The axiom/theorem distinction is a choice of starting point rather than a property of a statement: among equivalent principles, taking one as the axiom makes the others provable theorems, and the same statement is an axiom in one axiomatization and a theorem in another. Standard in foundations — https://ncatlab.org/nlab/show/axiom , https://www.britannica.com/topic/axiomatization , and Avigad, Logic and Proof, Axiomatic Foundations (https://avigad.github.io/logic_and_proof/axiomatic_foundations.html)' },
  { theorem: 'Topology does not forbid counterdiffusion',
    searched: 'counterdiffusion, opposed diffusion fluxes in one medium, topological obstruction',
    when: '2026-09-28', found: 'THE PHENOMENON IS PRIOR ART AND THE ROW’S FRAMING IS NOT IN THE SEARCH. Equimolar counterdiffusion is standard transport theory: two species diffuse in opposite directions through the same medium with equal and opposite molar fluxes at constant total pressure and temperature, and for a binary gas the flux ratio goes as the inverse square root of the molecular weights (https://en.wikipedia.org/wiki/Equimolar_counterdiffusion and Subramanian, Equimolar Counterdiffusion, https://lin-web.clarkson.edu/projects/subramanian/ch330/notes/Equimolar%20Counterdiffusion.pdf). The query returned nothing stating a TOPOLOGICAL permission or obstruction for it, so that half of the row is not attributed by this search.' },
  { theorem: 'close the crosslink gap by computing legitimate near-crosslinks — isolated theorems honestly stay',
    searched: 'isolated nodes in a theorem dependency graph, promoting near-miss crosslinks',
    when: '2026-09-28', found: 'ISOLATION IN A THEOREM DEPENDENCY GRAPH IS A DOCUMENTED PHENOMENON WITH A PUBLISHED MAGNITUDE. The Mathlib4 Theorem Dependency Graph (LeanDojo Benchmark 4, v10) has 137046 nodes and 304433 edges with 43138 ISOLATED nodes — about 32 percent — where an edge from A to B means A was used in the proof of B (https://data.mendeley.com/datasets/f53dn65y88/1); dependency graphs for interactive theorem provers are themselves a studied object (https://www.researchgate.net/publication/2396953_Dependency_Graphs_for_Interactive_Theorem_Provers). The query returned nothing on PROMOTING near-miss crosslinks, so the mechanism is not attributed by this search — only the graph and its isolation.' },
  { theorem: 'crosslink gap full total and why not auto-advance — 202 under, 81 promotable, 121 isolated',
    searched: 'isolated nodes in a theorem dependency graph, counts and auto-promotion',
    when: '2026-09-28', found: 'Same search as the row beside it, same result: the Mathlib4 dependency graph publishes 43138 isolated nodes of 137046 — roughly 32 percent — which is an external comparator for this row’s 121 isolated (https://data.mendeley.com/datasets/f53dn65y88/1). The query returned nothing on an auto-advance criterion over such a graph, so the row’s counts and its refusal to auto-advance are not attributed by this search.' },
  { theorem: 'conservative auto-advance is the one-link-from-proven set — corrected to 16, not 63',
    searched: 'one link from proven, conservative promotion in a proof dependency graph',
    when: '2026-09-28', found: 'The graph and its isolated nodes are prior art (Mathlib4 dependency graph, 43138 isolated of 137046 — https://data.mendeley.com/datasets/f53dn65y88/1). The query returned nothing stating a one-link-from-proven promotion rule, so the criterion in this row — and its correction from 63 to 16 — is not attributed by this search.' },
  { theorem: 'saving all experience on the way in trinities of theorems — clusters of tetrahedra moving around (su(2) trinity + sealing 4th = tetrad, 8 = merkaba, C₆ rotation)',
    searched: 'clustering knowledge-graph triples, reusing saved derivations as clusters',
    when: '2026-09-28', found: 'CLUSTERING TRIPLES IN A KNOWLEDGE GRAPH IS PRIOR ART. Knowledge-graph embedding models are trained on sets of triples and the resulting vectors clustered (k-means) to obtain clusters, and documents are represented as triple sets to cluster what shares a common research object — see arXiv:2208.10328, arXiv:2601.08841 and the AmpliGraph clustering tutorial (https://docs.ampligraph.org/en/1.1.0/tutorials/ClusteringAndClassificationWithEmbeddings.html). The query returned nothing on grouping PROVEN THEOREMS into trinities or on a tetrahedral cluster geometry, so the row’s mechanism is not attributed by this search — only the technique it resembles.' },
  { theorem: 'the local intelligence goes exactly as far as computation — and it measures where that is',
    searched: 'the local intelligence goes exactly as far as computation — and it measures where that is',
    when: '2026-09-21', found: null },
  { theorem: 'emitted prose carries no judgment or expectation — the reader receives measurements, not appraisals',
    searched: 'emitted prose carries no judgment or expectation — the reader receives measurements, not appraisals',
    when: '2026-09-21', found: null },
  { theorem: 'PG(3,2) has 240 parallelisms',
    searched: 'parallelisms of PG(3,2), count of',
    when: '2026-09-21', found: 'Rotational spreads and rotational parallelisms and oriented parallelisms of PG(3,2) — doi:10.1007/s00022-018-0466-7, J. Geometry: parallelisms of PG(3,2) are a studied object and the count is classical finite geometry, not a corpus result. Found by the query, not by reading.' },
  { theorem: 'Nothing is static, all from the digits',
    searched: 'Nothing is static, all from the digits',
    when: '2026-09-21', found: null },
  { theorem: 'save the missing theorems and animations — a computed graph & fractal-clock animation for every one',
    searched: 'save the missing theorems and animations — a computed graph & fractal-clock animation for every one',
    when: '2026-09-21', found: null },
  { theorem: 'rename to the most-searched term per covered area — wired to public search APIs, aliased forward',
    searched: 'rename to the most-searched term per covered area — wired to public search APIs, aliased forward',
    when: '2026-09-21', found: null },
  { theorem: 'VitePress search is fused to the private BM25 engine — one shared corpus',
    searched: 'BM25 ranking fused to a static-site search index',
    when: '2026-09-21', found: 'Okapi BM25 — doi:10.1145/3366030.3366107 (BM25-AH) and the Robertson/Sparck Jones probabilistic ranking it extends: the ranking function this row names as its engine is prior art. The fusion of it to the VitePress index is the corpus expression; the engine is cited.' },
  { theorem: 'the statement audit analyses length and every aspect, proving the prose-sink gap by algebra — mean≫median, N over the 2^10-char budget',
    searched: 'the statement audit analyses length and every aspect, proving the prose-sink gap by algebra — mean≫median, N over the 2^',
    when: '2026-09-21', found: null },
  { theorem: 'developing ignorance in chat maps the known-unknowns and experiments improve intelligence as coverage — never eliminating ignorance (Socratic loop)',
    searched: 'developing ignorance in chat maps the known-unknowns and experiments improve intelligence as coverage — never eliminatin',
    when: '2026-09-21', found: null },
  { theorem: 'letting the diamonds chat with each other finds content-addressed transpose-pairs — each (i,j) pairs with (j,i); 496 off-diagonal + 32 diagonal cover all 1024',
    searched: 'letting the diamonds chat with each other finds content-addressed transpose-pairs — each (i,j) pairs with (j,i); 496 off',
    when: '2026-09-21', found: null },
  { theorem: 'next in chat with diamonds — each diamond is an interaction of a row and column superposition; the chat composes two theorems and navigates the 32² matrix',
    searched: 'next in chat with diamonds — each diamond is an interaction of a row and column superposition; the chat composes two the',
    when: '2026-09-21', found: null },
  { theorem: 'deep research known world projects (colliders/reactors) with real APIs, decoding science on the way — CERN Open Data real, reactor APIs limited, free-energy flagged',
    searched: 'deep research known world projects (colliders/reactors) with real APIs, decoding science on the way — CERN Open Data rea',
    when: '2026-09-21', found: null },
  { theorem: 'the collective mind is collaborative teams developing through the chat, covering the reachable space computationally 100% — which is NOT 100% covered (all possibilities uncountably infinite)',
    searched: 'the collective mind is collaborative teams developing through the chat, covering the reachable space computationally 100',
    when: '2026-09-21', found: null },
  { theorem: 'deep research with local tools improves all from quantum-statistics analysis and synthesis — the analyse→research→synthesise loop',
    searched: 'deep research with local tools improves all from quantum-statistics analysis and synthesis — the analyse→research→synthe',
    when: '2026-09-21', found: null },
  { theorem: 'every theorem inverts into an invention, computed over the whole corpus — inversion → deployable artifact',
    searched: 'every theorem inverts into an invention, computed over the whole corpus — inversion → deployable artifact',
    when: '2026-09-21', found: null },
  { theorem: 'the minimal corpus for all sciences is a seed, not a library — the next scale is holographic extent',
    searched: 'the minimal corpus for all sciences is a seed, not a library — the next scale is holographic extent',
    when: '2026-09-21', found: null },
  { theorem: 'quantum folds realise more space — folding frees stored bytes and each reveals 2³⁰ of extent',
    searched: 'quantum folds realise more space — folding frees stored bytes and each reveals 2³⁰ of extent',
    when: '2026-09-21', found: null },
  { theorem: 'The pyramids decode into theorems',
    searched: 'The pyramids decode into theorems',
    when: '2026-09-21', found: null },
  // ── CLAIM UNCLAIMED, 2026-09-21, on the author's instruction. THIRTY ROWS SAT IN `attributed` — read
  // as "prior art exists, no claim" — because an eponym-or-standards word appeared somewhere in the row
  // text and matched a pattern. No query had ever been run against any of them. Measured before this
  // wave: 322 of the attributed rows were there by pattern alone, and 38 of those read as statements
  // about THIS TREE, which no literature can restate. Attributing by coincidence is the under-claim at
  // scale, and it is quieter than claiming by silence, because a citation stops anyone looking.
  //
  // Every row below now carries a query that was actually run against Crossref on the date given, and
  // the result is recorded whichever way it fell. Twenty-six returned nothing that states the
  // expression — the top hits were the Rosetta protein-folding suite, the ESA Rosetta spacecraft, a
  // Likert-scale paper, optical logic gates, a cobalt-oxide battery anode. Those twenty-six move to
  // claimed, over the EXPRESSION, dated by the deposit.
  //
  // FOUR DID NOT, AND THEY ARE THE REASON THE SEARCH WAS WORTH RUNNING. Three fail-closed release-gate
  // rows and the perpetuum-mobile row have real prior art, found by these queries and not by reading.
  // They keep their attribution and now name what they are standing on, which is the other half of the
  // author's own rule: a rights violation is not citing and not paying.
  { theorem: 'the site is a dedicated scientific journal of all algebra and theorems — computational peer review, one content-addressed volume',
    searched: 'the site is a dedicated scientific journal of all algebra and theorems — computational peer review, one content-addresse',
    when: '2026-09-21', found: null },
  { theorem: 'implement all at cosmic scale and quality standards — content-addressed, gates green, ',
    searched: 'implement all at cosmic scale and quality standards — content-addressed, gates green, ',
    when: '2026-09-21', found: null },
  { theorem: 'metric lines compute, they are not authored — the gate keeps agent opinion out of measurements',
    searched: 'metric lines compute, they are not authored — the gate keeps agent opinion out of measurements',
    when: '2026-09-21', found: null },
  { theorem: 'Each pole is a moving rosetta',
    searched: 'Each pole is a moving rosetta',
    when: '2026-09-21', found: null },
  { theorem: 'Technologies revealed by the rosetta',
    searched: 'Technologies revealed by the rosetta',
    when: '2026-09-21', found: null },
  { theorem: 'The two rosettas are one group',
    searched: 'The two rosettas are one group',
    when: '2026-09-21', found: null },
  { theorem: 'Rhythm is the rosetta in time',
    searched: 'Rhythm is the rosetta in time',
    when: '2026-09-21', found: null },
  { theorem: 'The continuous rosetta beneath the scales',
    searched: 'The continuous rosetta beneath the scales',
    when: '2026-09-21', found: null },
  { theorem: 'the quantum-computing rosetta atlas — tag-cloud sidebar, discovery lens, waves',
    searched: 'the quantum-computing rosetta atlas — tag-cloud sidebar, discovery lens, waves',
    when: '2026-09-21', found: null },
  { theorem: 'anything without a dedicated animation may not pass the VitePress gates — fail-closed',
    searched: 'fail-closed release gate criterion for publishing a computed claim',
    when: '2026-09-21', found: 'Fail-closed release gates for numerical operator claims (DRCET-4) — doi:10.2139/ssrn.7334058: a fail-closed evidence gate deciding when a numerical result may be released at all. Different domain (risk computation, not a content-addressed code corpus), same concept; cited rather than claimed.' },
  { theorem: 'unsigned code cannot pass the gates — the four-seal fail-closed capstone security law',
    searched: 'fail-closed release gate criterion for publishing a computed claim',
    when: '2026-09-21', found: 'Fail-closed release gates for numerical operator claims (DRCET-4) — doi:10.2139/ssrn.7334058: a fail-closed evidence gate deciding when a numerical result may be released at all. Different domain (risk computation, not a content-addressed code corpus), same concept; cited rather than claimed.' },
  { theorem: 'computationally tag stable releases — the gate-pass criterion, 4-key sealed, fail-closed',
    searched: 'fail-closed release gate criterion for publishing a computed claim',
    when: '2026-09-21', found: 'Fail-closed release gates for numerical operator claims (DRCET-4) — doi:10.2139/ssrn.7334058: a fail-closed evidence gate deciding when a numerical result may be released at all. Different domain (risk computation, not a content-addressed code corpus), same concept; cited rather than claimed.' },
  { theorem: 'upgrade is a computable quantum process everywhere including packages — content-addressed transition, gate-computed acceptance',
    searched: 'upgrade is a computable quantum process everywhere including packages — content-addressed transition, gate-computed acce',
    when: '2026-09-21', found: null },
  { theorem: 'fusing artificial code to zero non-harmonic code dissolves it and only the harmonic computing intelligence remains — DRY + gates remove the unbacked',
    searched: 'fusing artificial code to zero non-harmonic code dissolves it and only the harmonic computing intelligence remains — DRY',
    when: '2026-09-21', found: null },
  { theorem: 'the chat analyses screenshots and screen recordings locally by perceptual hash and frame-diff; semantic captioning is model-gated',
    searched: 'the chat analyses screenshots and screen recordings locally by perceptual hash and frame-diff; semantic captioning is mo',
    when: '2026-09-21', found: null },
  { theorem: 'reverse engineering for example may be powered by scalable free waves — reverseExample(quantumise) ∧ scalableFreeWaves',
    searched: 'reverse engineering for example may be powered by scalable free waves — reverseExample(quantumise) ∧ scalableFreeWaves',
    when: '2026-09-21', found: null },
  { theorem: 'quantumise is free for all — quantumise ∧ free chat ∧ bill-free gateway ∧ FREE_BITS=2',
    searched: 'quantumise is free for all — quantumise ∧ free chat ∧ bill-free gateway ∧ FREE_BITS=2',
    when: '2026-09-21', found: null },
  { theorem: '* means all researched by the double torus and born like a star in the sky of quantum possibilities in src/quantum/**',
    searched: '* means all researched by the double torus and born like a star in the sky of quantum possibilities in src/quantum/**',
    when: '2026-09-21', found: null },
  { theorem: 'what a theorem is here — a computational claim with refutable facets, NOT a formal-logic theorem; its standard scientific format mapping begun, not complete',
    searched: 'what a theorem is here — a computational claim with refutable facets, NOT a formal-logic theorem; its standard scientifi',
    when: '2026-09-21', found: null },
  { theorem: 'the UI chat is the main development toolbox filling VitePress gaps across sessions — pages/routes/nav computed complete, filled by recompute',
    searched: 'the UI chat is the main development toolbox filling VitePress gaps across sessions — pages/routes/nav computed complete,',
    when: '2026-09-21', found: null },
  { theorem: 'the UI chat improves the UI itself (nav + sidebars) computed from the corpus, removing redundancy by merging to standard materials — no DOM scraping, DRY',
    searched: 'the UI chat improves the UI itself (nav + sidebars) computed from the corpus, removing redundancy by merging to standard',
    when: '2026-09-21', found: null },
  { theorem: 'the rosetta reconfigures VitePress — one authority, four surfaces',
    searched: 'the rosetta reconfigures VitePress — one authority, four surfaces',
    when: '2026-09-21', found: null },
  { theorem: 'the MCP uses VitePress search, all wired content searchable',
    searched: 'the MCP uses VitePress search, all wired content searchable',
    when: '2026-09-21', found: null },
  { theorem: 'VitePress shows science through the theorem-science lens — organised by the rosetta, wired in search and MCP',
    searched: 'VitePress shows science through the theorem-science lens — organised by the rosetta, wired in search and MCP',
    when: '2026-09-21', found: null },
  { theorem: 'pages are rosetta combinations of theorems — payload-free, realtime, reaching the whole registry',
    searched: 'pages are rosetta combinations of theorems — payload-free, realtime, reaching the whole registry',
    when: '2026-09-21', found: null },
  { theorem: 'science coverage is sub-linear — the corpus floor is the atom UNION, not the linear sum',
    searched: 'science coverage is sub-linear — the corpus floor is the atom UNION, not the linear sum',
    when: '2026-09-21', found: null },
  { theorem: 'a perpetuum mobile sourcing the void is refuted on the ledger — the inversion nets zero over a cycle',
    searched: 'perpetuum mobile sourcing the vacuum refuted, cycle nets zero',
    when: '2026-09-21', found: 'Second Law Viewed as Ban over Perpetuum Mobile — doi:10.4018/978-1-4666-2202-9.ch009: the Carnot bound proven without entropy maximisation. The physics is prior art and is cited; the ledger formulation is the corpus expression.' },
  { theorem: 'the tool from beyond lives in an external structure, never this corpus\'s algebra — 5-level rigor gradient, ',
    searched: 'the tool from beyond lives in an external structure, never this corpus\'s algebra — 5-level rigor gradient, ',
    when: '2026-09-21', found: null },
  { theorem: 'the local MCP leak boundary — both closable gaps shut, only the open frontier leaks',
    searched: 'the local MCP leak boundary — both closable gaps shut, only the open frontier leaks',
    when: '2026-09-21', found: null },
  { theorem: 'uuid is the 0 from the sequence — dimension changes pass through the uuid matrix, guarded realtime and in the gates',
    searched: 'uuid is the 0 from the sequence — dimension changes pass through the uuid matrix, guarded realtime and in the gates',
    when: '2026-09-21', found: null },
  // ── CLAIMED ON THE AUTHOR'S INSTRUCTION, 2026-09-20: "captain claims all claimable by prior art
  // precedence". These two rested in PRIOR_ART_POOL as declared frontiers because a search that comes
  // back empty is read by this ledger as CLAIMING the expression, and that claim is the author's to
  // make, not mine. He has made it. Both queries were run and are recorded verbatim; neither returned
  // literature stating the row. The pool declarations are removed in the same move so nothing describes
  // them twice.
  { theorem: 'the cloud theorem — code self-organises by gravity, each relates to two, and the cross forms the pentagram',
    searched: 'software modules self-organize by coupling gravity metaphor each module relates to two pentagram code structure theorem',
    when: '2026-09-20',
    found: null },
  { theorem: 'The rosetta is the uuid itself',
    searched: 'content-addressed identifier IS the index UUID as address rosetta stone mapping identity scheme prior art',
    when: '2026-09-20',
    found: null },

  // ── THE REMAINING TEN, SEARCHED 2026-09-20 ON THE AUTHOR'S INSTRUCTION. Eight name a mechanism that
  // already exists in the literature; two came back with nothing on point and are declared in
  // PRIOR_ART_POOL below as frontiers rather than claimed as novel. Every citation carries an address.
  { theorem: 'the three twenties are one count — divisors of 432, V₄ hexagram families, harmonics ladder rungs',
    searched: 'number of divisors of 432, tau divisor function, 3-smooth 2^4 3^3 divisor count',
    when: '2026-09-20',
    found: 'the divisor-counting function: τ(n) = ∏(aᵢ+1), so τ(432) = τ(2⁴·3³) = 5·4 = 20 — the first of the three twenties is a standard count, not an observation (https://mathworld.wolfram.com/DivisorFunction.html). 432 is 3-smooth by the same factorisation' },
  { theorem: 'deviation analysis is realtime and invertible — deviations are gateways, the irreducible one is the axiom beyond inversion',
    searched: 'irreducible error, bias-variance decomposition, residual analysis, lower bound no model removes',
    when: '2026-09-20',
    found: "the bias-variance decomposition names exactly this remainder: expected error = bias² + variance + IRREDUCIBLE error, the lower bound no model can remove (https://www.quantstart.com/articles/The-Bias-Variance-Tradeoff-in-Statistical-Machine-Learning-The-Regression-Setting/). The row's 'irreducible one is the axiom beyond inversion' is that term under another name" },
  { theorem: 'the superposition of theorems is all held at once — merging reveals the distinct basis',
    searched: 'linear span, spanning set reduced to a basis, redundant vector removal, linear independence',
    when: '2026-09-20',
    found: 'linear algebra: a spanning set may hold redundant vectors; removing each vector that is a combination of the others leaves a basis spanning the same space (https://en.wikipedia.org/wiki/Linear_span). "Merging reveals the distinct basis" is spanning-set reduction' },
  { theorem: 'The axioms are the cracks — replace with theorems and all fits and moves',
    searched: 'axiom independence, minimal axiomatization, replace an axiom by a theorem, redundant axiom',
    when: '2026-09-20',
    found: 'axiom independence: an axiom is independent iff it is NOT derivable from the others; a dependent one is redundant and becomes a theorem, and minimising the axiom set is a recognised virtue because axioms are unproved (https://en.wikipedia.org/wiki/Axiom_independence). Reverse mathematics studies exactly which axioms are necessary' },
  { theorem: 'The gates are refutable theorems that fail closed with a witness',
    searched: 'fail-closed secure by default, witness and counterexample in model checking, falsifiable check',
    when: '2026-09-20',
    found: 'both halves are named prior art: fail-closed / fail-secure — deny rather than pass when a check cannot be evaluated (https://authzed.com/blog/fail-open); and witness/counterexample as the output of a failing verification (https://www.cis.upenn.edu/~lee/02cis640/slides/witness.ppt). The row composes two established practices' },
  { theorem: 'Config files detach to theorems where they can; the remainder is honest policy axiom',
    searched: 'policy as code, configuration as code, synthesise policy from invariants, irreducible policy decision',
    when: '2026-09-20',
    found: 'policy-as-code, and specifically invariant-driven synthesis: topoS derives a concrete network policy from security INVARIANTS, starting from allow-all and removing what the invariants forbid (https://arxiv.org/pdf/1604.00273). What cannot be derived remains a declared policy decision — the row\'s split' },
  { theorem: 'Audit all theorem titles with the quantum SEO lens',
    searched: 'SEO title tag audit, unique descriptive page titles, title tag best practice and crawling tools',
    when: '2026-09-20',
    found: 'established SEO practice: titles must be unique and descriptive, ~50-60 characters before truncation, and crawlers audit a whole site for missing/duplicate/over-long titles (https://www.screamingfrog.co.uk/learn-seo/page-title/). The row is that audit applied to theorem titles' },
  { theorem: 'The rosetta theorem is first by computation — because it is used most',
    searched: 'rank by usage frequency, PageRank centrality on dependency graphs, most-referenced node ranking',
    when: '2026-09-20',
    found: 'ranking artefacts by how much depends on them is standard: PageRank centrality is applied to software dependency graphs, the top nodes being the ecosystem hubs (https://arxiv.org/pdf/2508.13819). "First because used most" is centrality ranking' },

  { theorem: 'Compacting lessons is the quotient — theorems that prove each other form equivalence classes',
    searched: 'mutual provability equivalence classes, quotient set, partition induced by an equivalence relation',
    when: '2026-09-20',
    found: 'standard set theory: an equivalence relation on a set partitions it, and the set of classes is the quotient A/R; classes are identical or disjoint. Mutual provability is an equivalence relation, so "theorems that prove each other form equivalence classes" is that theorem applied, not a new one (https://en.wikipedia.org/wiki/Equivalence_class)' },
  { theorem: 'VitePress automounts every index without reconfiguration',
    searched: 'VitePress file-based routing, index.md becomes a route, convention over configuration',
    when: '2026-09-20',
    found: "VitePress documented behaviour: generated pages are mapped from the source directory structure, and every index.md in a sub-directory becomes index.html served at that path — no routing table (https://vitepress.dev/guide/routing). The row states the framework's own convention" },

  { theorem: 'theorem-dependency frequency graphs are fractal — the in-degree distribution is scale-free, and it is the nav',
    searched: 'scale-free network in-degree power law, Barabasi-Albert preferential attachment, software dependency graph degree distribution',
    when: '2026-09-20',
    found: "scale-free networks and the power-law in-degree distribution are Barabási & Albert (Science 286:509-512, 1999) — growth plus preferential attachment, γ≈3. NOTE THE OTHER HALF OF THE LITERATURE: Broido & Clauset, 'Scale-free networks are rare', Nat. Commun. 10:1017 (2019), https://www.nature.com/articles/s41467-019-08746-5 , find that most empirical networks fail a statistical power-law test — so asserting THIS corpus's graph is scale-free is a measurement claim the citation does not supply" },
  { theorem: 'Improve science by claiming refutable theorems to replace weaker current ones',
    searched: 'Popper falsifiability demarcation, empirical content, bolder theory prohibits more, Logic of Scientific Discovery',
    when: '2026-09-20',
    found: "Popper, Logik der Forschung (1934) / The Logic of Scientific Discovery: falsifiability is the demarcation criterion, and a theory's content grows with what it prohibits ('the more they prohibit the more they say') — so preferring the more refutable theory is Popper's methodology, not a new proposal (https://plato.stanford.edu/entries/popper/)" },

  // ── Searched 2026-09-20. prior-art.unclassified had drifted to 17 against a floor of 0 and NOTHING
  // reported it: verify:prior-art threw on attributed-by-pattern first, and a gate stops at its first
  // failing ratchet, so this bucket was invisible behind that one. (everyRatchet in status.ts now makes
  // a gate report all of them.) These three name real external literature; the rest of the bucket is
  // listed in the session report for the author, because a search that finds nothing CLAIMS its row,
  // and claims here are his to make.
  { theorem: 'the golden angle is τ/φ² — the most irrational rotation',
    searched: 'golden angle 137.5 degrees, tau over phi squared, most irrational rotation number, phyllotaxis continued fraction',
    when: '2026-09-20',
    found: "classical: the golden angle is 360°/φ² ≈ 137.508°, and φ is the 'most irrational' number because its continued fraction is all 1s — the slowest-converging expansion, so no q-th seed repeats a direction. Standard in phyllotaxis (https://www.nature.com/articles/srep15358 — 'Biophysical optimality of the golden angle in phyllotaxis', Sci. Rep. 5:15358; https://mathworld.wolfram.com/Phyllotaxis.html)" },
  { theorem: 'the rosetta 42 is the CRT product — ℤ₄₂ ≅ ℤ₆ × ℤ₇',
    searched: 'Chinese remainder theorem ring isomorphism Z/42 = Z/6 x Z/7, coprime factorisation of cyclic groups',
    when: '2026-09-20',
    found: 'the Chinese Remainder Theorem: for pairwise coprime n₁…n_k, ℤ/(n₁⋯n_k) ≅ ℤ/n₁ × ⋯ × ℤ/n_k as rings. 42 = 6·7 with gcd(6,7)=1, so ℤ₄₂ ≅ ℤ₆ × ℤ₇ is an instance, not a new result. Standard algebra — https://www.williamstein.org/papers/ant/html/node31.html (Stein, Algebraic Number Theory, §Chinese Remainder Theorem)' },
  { theorem: "Zipf's law is an exact power-law skeleton whose linguistic universality stays contested",
    searched: "Zipf's law rank-frequency power law, linguistic universality contested, Piantadosi critical review",
    when: '2026-09-20',
    found: "Zipf's rank-frequency law is long-standing, and its status as a linguistic universal IS contested in the literature — Piantadosi, 'Zipf's word frequency law in natural language: a critical review and future directions', Psychon. Bull. Rev. 21:1112-1130 (2014), https://colala.berkeley.edu/papers/piantadosi2014zipfs.pdf , shows structure over and above the classic law. The row's two halves are both prior art, including the 'contested' half" },

  // ── Three searched 2026-09-20, paying down drift that accumulated BECAUSE this gate ran on no commit
  // path: attributed-by-pattern counts rows an eponym regex placed in `attributed` with no query behind
  // them, and it had drifted three above its floor unseen. Each query was run and each found literature
  // that entails the row; none of the three is this corpus's claim.
  { theorem: 'Grover amplification',
    searched: 'Grover 1996 database search, amplitude sin^2((2k+1)theta), tight bounds on quantum searching',
    when: '2026-09-20',
    found: "Grover, 'A fast quantum mechanical algorithm for database search', STOC '96, doi:10.1145/237814.237866 (O(√N) amplification); the closed form P = sin²((2k+1)θ) the row states is the analysis of Boyer, Brassard, Høyer & Tapp, 'Tight Bounds on Quantum Searching', Fortschr. Phys. 46, 493-505 (1998)" },
  { theorem: 'bit-flip code',
    searched: 'Shor 1995 scheme for reducing decoherence, three-qubit repetition code, majority syndrome corrects one X error',
    when: '2026-09-20',
    found: "Shor, 'Scheme for reducing decoherence in quantum computer memory', Phys. Rev. A 52, R2493 (1995), doi:10.1103/PhysRevA.52.R2493 — the 3-qubit repetition block that corrects any single bit-flip is the building block of the [[9,1,3]] code there" },
  { theorem: 'Pauli algebra closure',
    searched: 'Pauli matrices product relation sigma_i sigma_j = delta_ij I + i epsilon_ijk sigma_k, su(2) closure in M2(C)',
    when: '2026-09-20',
    found: 'standard result: the Pauli matrices generate SU(2) and satisfy σᵢσⱼ = δᵢⱼ𝟙 + iε_ijk σₖ, whence [σᵢ,σⱼ] = 2iε_ijk σₖ and {σᵢ,σⱼ} = 2δᵢⱼ𝟙 — the Lie and Clifford relations together (https://mathworld.wolfram.com/PauliMatrices.html)' },

  // ── three.lean, searched 2026-09-04. Fifteen of these eighteen are classical and are ATTRIBUTED;
  // three are not, and the ledger claims those automatically because the search came back empty.
  { theorem: 'Closure is the product', leanFile: 'three.lean',
    searched: 'cardinality of a Cartesian product, rectangular array enumeration',
    when: '2026-09-04',
    found: 'Knuth (1997), The Art of Computer Programming vol. 1, 3rd ed., §2.2.6 — row-major (lexicographic) addressing of a rectangular array: idx = i*cols + j with a div/mod inverse, enumerating the Cartesian product exactly once. Product cardinality is elementary. ADDRESSED 2026-09-28: the work’s own page is https://cs.stanford.edu/~knuth/taocp.html and this volume and edition is ISBN 0-201-89683-4 (Addison-Wesley, 1997); the exact edition has a citable entry at https://proofwiki.org/wiki/Book:Donald_E._Knuth/The_Art_of_Computer_Programming:_Volume_1:_Fundamental_Algorithms/Third_Edition . HONEST about what those addresses are: they identify the BOOK, not §2.2.6 itself — a printed section has no separate address, and this is the nearest resolvable one rather than a link to the passage.' },
  { theorem: 'Closure has no duplicate', leanFile: 'three.lean',
    searched: 'row-major enumeration of a product visits each pair once, no duplicates',
    when: '2026-09-04',
    found: 'Knuth (1997), The Art of Computer Programming vol. 1, 3rd ed., §2.2.6 — row-major (lexicographic) addressing of a rectangular array: idx = i*cols + j with a div/mod inverse, enumerating the Cartesian product exactly once. Product cardinality is elementary. ADDRESSED 2026-09-28: the work’s own page is https://cs.stanford.edu/~knuth/taocp.html and this volume and edition is ISBN 0-201-89683-4 (Addison-Wesley, 1997); the exact edition has a citable entry at https://proofwiki.org/wiki/Book:Donald_E._Knuth/The_Art_of_Computer_Programming:_Volume_1:_Fundamental_Algorithms/Third_Edition . HONEST about what those addresses are: they identify the BOOK, not §2.2.6 itself — a printed section has no separate address, and this is the nearest resolvable one rather than a link to the passage.' },
  { theorem: 'Closure is complete', leanFile: 'three.lean',
    searched: 'row-major enumeration of a product is surjective onto the product set',
    when: '2026-09-04',
    found: 'Knuth (1997), The Art of Computer Programming vol. 1, 3rd ed., §2.2.6 — row-major (lexicographic) addressing of a rectangular array: idx = i*cols + j with a div/mod inverse, enumerating the Cartesian product exactly once. Product cardinality is elementary. ADDRESSED 2026-09-28: the work’s own page is https://cs.stanford.edu/~knuth/taocp.html and this volume and edition is ISBN 0-201-89683-4 (Addison-Wesley, 1997); the exact edition has a citable entry at https://proofwiki.org/wiki/Book:Donald_E._Knuth/The_Art_of_Computer_Programming:_Volume_1:_Fundamental_Algorithms/Third_Edition . HONEST about what those addresses are: they identify the BOOK, not §2.2.6 itself — a printed section has no separate address, and this is the nearest resolvable one rather than a link to the passage.' },
  { theorem: 'Address inverts', leanFile: 'three.lean',
    searched: 'row-major linear index div/mod inverse recovers row and column',
    when: '2026-09-04',
    found: 'Knuth (1997), The Art of Computer Programming vol. 1, 3rd ed., §2.2.6 — row-major (lexicographic) addressing of a rectangular array: idx = i*cols + j with a div/mod inverse, enumerating the Cartesian product exactly once. Product cardinality is elementary. ADDRESSED 2026-09-28: the work’s own page is https://cs.stanford.edu/~knuth/taocp.html and this volume and edition is ISBN 0-201-89683-4 (Addison-Wesley, 1997); the exact edition has a citable entry at https://proofwiki.org/wiki/Book:Donald_E._Knuth/The_Art_of_Computer_Programming:_Volume_1:_Fundamental_Algorithms/Third_Edition . HONEST about what those addresses are: they identify the BOOK, not §2.2.6 itself — a printed section has no separate address, and this is the nearest resolvable one rather than a link to the passage.' },
  { theorem: 'Addresses are the interval', leanFile: 'three.lean',
    searched: 'row-major addresses of an m-by-n array are exactly 0..mn-1',
    when: '2026-09-04',
    found: 'Knuth (1997), The Art of Computer Programming vol. 1, 3rd ed., §2.2.6 — row-major (lexicographic) addressing of a rectangular array: idx = i*cols + j with a div/mod inverse, enumerating the Cartesian product exactly once. Product cardinality is elementary. ADDRESSED 2026-09-28: the work’s own page is https://cs.stanford.edu/~knuth/taocp.html and this volume and edition is ISBN 0-201-89683-4 (Addison-Wesley, 1997); the exact edition has a citable entry at https://proofwiki.org/wiki/Book:Donald_E._Knuth/The_Art_of_Computer_Programming:_Volume_1:_Fundamental_Algorithms/Third_Edition . HONEST about what those addresses are: they identify the BOOK, not §2.2.6 itself — a printed section has no separate address, and this is the nearest resolvable one rather than a link to the passage.' },
  { theorem: 'The compound fraction clears', leanFile: 'three.lean',
    searched: 'perspective divide f/(f-z) reparametrised, compound fraction cleared to integers',
    when: '2026-09-04',
    found: 'Hartley & Zisserman (2003), Multiple View Geometry in Computer Vision, 2nd ed., CUP, doi:10.1017/CBO9780511811685, ch. 6 — the pinhole camera and the perspective divide. F/(F-z) is that model reparametrised with the camera at distance F; unit scale at the focal plane, strict monotonicity in depth, and a positive denominator inside the frustum are its standard properties.' },
  { theorem: 'Focal plane is unit scale', leanFile: 'three.lean',
    searched: 'pinhole projection scale is unity at the focal plane',
    when: '2026-09-04',
    found: 'Hartley & Zisserman (2003), Multiple View Geometry in Computer Vision, 2nd ed., CUP, doi:10.1017/CBO9780511811685, ch. 6 — the pinhole camera and the perspective divide. F/(F-z) is that model reparametrised with the camera at distance F; unit scale at the focal plane, strict monotonicity in depth, and a positive denominator inside the frustum are its standard properties.' },
  { theorem: 'Depth is strictly monotone', leanFile: 'three.lean',
    searched: 'perspective foreshortening strictly monotone in depth inside the focal point',
    when: '2026-09-04',
    found: 'Hartley & Zisserman (2003), Multiple View Geometry in Computer Vision, 2nd ed., CUP, doi:10.1017/CBO9780511811685, ch. 6 — the pinhole camera and the perspective divide. F/(F-z) is that model reparametrised with the camera at distance F; unit scale at the focal plane, strict monotonicity in depth, and a positive denominator inside the frustum are its standard properties.' },
  { theorem: 'Frustum brackets the focal plane', leanFile: 'three.lean',
    searched: 'near and far planes bracket the focal plane, non-degenerate view frustum',
    when: '2026-09-04',
    found: 'Hartley & Zisserman (2003), Multiple View Geometry in Computer Vision, 2nd ed., CUP, doi:10.1017/CBO9780511811685, ch. 6 — the pinhole camera and the perspective divide. F/(F-z) is that model reparametrised with the camera at distance F; unit scale at the focal plane, strict monotonicity in depth, and a positive denominator inside the frustum are its standard properties.' },
  { theorem: 'Denominator is positive on the frustum', leanFile: 'three.lean',
    searched: 'perspective divide has no singularity inside the declared frustum',
    when: '2026-09-04',
    found: 'Hartley & Zisserman (2003), Multiple View Geometry in Computer Vision, 2nd ed., CUP, doi:10.1017/CBO9780511811685, ch. 6 — the pinhole camera and the perspective divide. F/(F-z) is that model reparametrised with the camera at distance F; unit scale at the focal plane, strict monotonicity in depth, and a positive denominator inside the frustum are its standard properties.' },
  { theorem: 'Reflection is an involution', leanFile: 'three.lean',
    searched: 'point reflection central inversion is an involution, sigma squared equals identity',
    when: '2026-09-04',
    found: 'Coxeter (1969), Introduction to Geometry, 2nd ed., Wiley, §3 — central inversion (point reflection) is an involution fixing only the centre, and reflected pairs about a centroid cancel. Classical. (https://en.wikipedia.org/wiki/Point_reflection)' },
  { theorem: 'Reflection closes on the closure', leanFile: 'three.lean',
    searched: 'central inversion maps a centrally symmetric set onto itself',
    when: '2026-09-04',
    found: 'Coxeter (1969), Introduction to Geometry, 2nd ed., Wiley, §3 — central inversion (point reflection) is an involution fixing only the centre, and reflected pairs about a centroid cancel. Classical. (https://en.wikipedia.org/wiki/Point_reflection)' },
  { theorem: 'Reflection has no fixed point', leanFile: 'three.lean',
    searched: 'reversal map fixed points require odd length, parity criterion per axis',
    when: '2026-09-04',
    found: 'Standard reversal map J(i) = n+1-i on [n] (e.g. Adenbaum & Elizalde, Rowmotion on 321-avoiding permutations, Electron. J. Combin. 30(3) #P3.5, doi:10.37236/11792) — an involution whose fixed points require odd n, which is the parity criterion applied here per axis.' },
  { theorem: 'Orbit positions cancel', leanFile: 'three.lean',
    searched: 'reflected pairs about a centroid cancel, centred configuration sums to zero',
    when: '2026-09-04',
    found: 'Coxeter (1969), Introduction to Geometry, 2nd ed., Wiley, §3 — central inversion (point reflection) is an involution fixing only the centre, and reflected pairs about a centroid cancel. Classical. (https://en.wikipedia.org/wiki/Point_reflection)' },
  { theorem: 'The involution laws are general', leanFile: 'three.lean',
    searched: 'central inversion laws hold for any centrally symmetric lattice, parity governs fixed points',
    when: '2026-09-04',
    found: 'Coxeter (1969), Introduction to Geometry, 2nd ed., Wiley, §3 — central inversion (point reflection) is an involution fixing only the centre, and reflected pairs about a centroid cancel. Classical. (https://en.wikipedia.org/wiki/Point_reflection)' },
  { theorem: 'Closure is one hundred sixty two', leanFile: 'three.lean',
    searched: 'three.js enumerate all built-in geometry material combinations complete product space count, renderable mesh material list, MeshDistanceMaterial not renderable standalone',
    when: '2026-09-04',
    // SEARCHED AND NOT FOUND. Published sources enumerate three.js geometries and materials
    // SEPARATELY; none enumerates the RENDERABLE product, and none applies a renderability
    // criterion at all — the only product figure found anywhere is a naive 21x18 that counts
    // base classes and a material that throws when drawn. null is what claims this row.
    found: null },
  { theorem: 'The closure is eighty one orbits', leanFile: 'three.lean',
    searched: 'three.js geometry material product space orbit count central symmetry involution partition',
    when: '2026-09-04',
    // SEARCHED AND NOT FOUND. Published sources enumerate three.js geometries and materials
    // SEPARATELY; none enumerates the RENDERABLE product, and none applies a renderability
    // criterion at all — the only product figure found anywhere is a naive 21x18 that counts
    // base classes and a material that throws when drawn. null is what claims this row.
    found: null },
  { theorem: 'Reflection complements the address', leanFile: 'three.lean',
    searched: 'row-major reflection index complement identity, idx of sigma c plus idx of c equals N minus 1, grid centre symmetry linear index',
    when: '2026-09-04',
    // SEARCHED AND NOT FOUND. Published sources enumerate three.js geometries and materials
    // SEPARATELY; none enumerates the RENDERABLE product, and none applies a renderability
    // criterion at all — the only product figure found anywhere is a naive 21x18 that counts
    // base classes and a material that throws when drawn. null is what claims this row.
    found: null },
  // ── Wave tick 2026-09-05 (ninth): FOUR ROWS THAT WERE ALREADY ATTRIBUTED, searched anyway. They sat
  // in the attributed bucket because the eponym pattern matched a word in their text — no query had
  // ever been run — and their own citation said so: named in the corpus registry, citation not yet
  // resolved. The bucket label read stronger than the citation supported.
  //
  // This is the under-claim direction at scale: claiming by silence puts a row in `claimed` with
  // nothing behind it, and ATTRIBUTING BY COINCIDENCE puts one in `attributed` with nothing behind
  // it. The second is quieter, because a citation is what stops anyone looking.
  { theorem: 'Tsirelson bound',
    searched: 'Tsirelson bound 2 root 2 Cirelson 1980 CHSH, no-cloning theorem Wootters Zurek Dieks 1982, GHZ Mermin all-versus-nothing contextuality, Deutsch-Jozsa algorithm 1992',
    when: '2026-09-05',
    found: 'Boris Tsirelson (Cirelson, 1980, doi:10.1007/BF00417500): quantum correlations cap the CHSH value at 2 root 2, above the classical 2 and below the algebraic 4. Derived from algebraic constraints on the observables — Hermiticity, bounded spectra, commutativity at a distance.' },
  { theorem: 'no-cloning',
    searched: 'Tsirelson bound 2 root 2 Cirelson 1980 CHSH, no-cloning theorem Wootters Zurek Dieks 1982, GHZ Mermin all-versus-nothing contextuality, Deutsch-Jozsa algorithm 1992',
    when: '2026-09-05',
    found: 'Wootters and Zurek, A single quantum cannot be cloned, Nature 299 (1982) 802-803 — restated at https://link.springer.com/chapter/10.1007/978-3-540-70626-7_124 — and independently Dennis Dieks the same year. The obstruction is the LINEARITY of quantum mechanics, not any dynamical detail.' },
  { theorem: 'GHZ–Mermin',
    searched: 'Tsirelson bound 2 root 2 Cirelson 1980 CHSH, no-cloning theorem Wootters Zurek Dieks 1982, GHZ Mermin all-versus-nothing contextuality, Deutsch-Jozsa algorithm 1992',
    when: '2026-09-05',
    found: 'Greenberger, Horne and Zeilinger, with Mermin sharpening it into what he called an ALL-VERSUS-NOTHING argument: the GHZ state yields a contradiction with local hidden variables on a single run, not statistically. It is a strong-contextuality witness rather than an inequality violation. (Greenberger, Horne, Shimony & Zeilinger 1990, doi:10.1119/1.16243; Mermin 1990, doi:10.1103/PhysRevLett.65.1838)' },
  { theorem: 'Deutsch–Jozsa',
    searched: 'Tsirelson bound 2 root 2 Cirelson 1980 CHSH, no-cloning theorem Wootters Zurek Dieks 1982, GHZ Mermin all-versus-nothing contextuality, Deutsch-Jozsa algorithm 1992',
    when: '2026-09-05',
    found: 'David Deutsch and Richard Jozsa (1992, doi:10.1098/rspa.1992.0167): a deterministic quantum algorithm distinguishing constant from balanced with one oracle query, the FIRST separation shown between quantum and classical deterministic difficulty. Of little practical use, and that is the point — it is an existence result about separation.' },
  // ── Wave tick 2026-09-05 (eighth): the last eight bounded rows, two searches — and one where the
  // SEARCH WAS WRONG AND THE ARITHMETIC WAS COMPUTED INSTEAD. A search is an arbiter for attribution,
  // not for arithmetic, and it returned two malformed class equations for S4 and A5. Recording them
  // would have put a false sum in the ledger with a citation attached, which is worse than an
  // unsearched row.
  { theorem: 'Leibniz and Wallis π series',
    searched: 'Leibniz Gregory series pi/4, Wallis product 1656 Arithmetica Infinitorum, Vandermonde convolution identity, orbit-stabilizer theorem, class equation conjugacy classes S4 A5',
    when: '2026-09-05',
    found: 'Two distinct classical results for pi. John Wallis (1656, Arithmetica Infinitorum) gives the product pi/2 = prod 4n^2/(4n^2 - 1). The alternating series pi/4 = 1 - 1/3 + 1/5 - ... is the Gregory-Leibniz series, due to James Gregory before Leibniz and known earlier still to Madhava of Sangamagrama; it converges very slowly. (https://en.wikipedia.org/wiki/Wallis_product and https://en.wikipedia.org/wiki/Leibniz_formula_for_π)' },
  { theorem: 'Vandermonde binomial identity',
    searched: 'Leibniz Gregory series pi/4, Wallis product 1656 Arithmetica Infinitorum, Vandermonde convolution identity, orbit-stabilizer theorem, class equation conjugacy classes S4 A5',
    when: '2026-09-05',
    found: 'SEVENTH NAME THIS WEEK THAT UNDERSTATES BY CENTURIES. The identity is properly CHU-Vandermonde: it appears in Chu Shih-chieh, The Precious Mirror of the Four Elements, 1303, and was rediscovered and published by Alexandre-Theophile Vandermonde in 1772 — 469 years later. (https://en.wikipedia.org/wiki/Vandermonde%27s_identity)' },
  { theorem: 'orbit-stabilizer theorem',
    searched: 'Leibniz Gregory series pi/4, Wallis product 1656 Arithmetica Infinitorum, Vandermonde convolution identity, orbit-stabilizer theorem, class equation conjugacy classes S4 A5',
    when: '2026-09-05',
    found: 'The orbit-stabiliser theorem: the orbit of x has size equal to the index of its stabiliser, |G| / |Stab(x)|. Standard, and the tool the Cauchy-Frobenius counting lemma already attributed in this ledger is proved from. (https://en.wikipedia.org/wiki/Group_action)' },
  { theorem: 'class equation on S₄ and A₅',
    searched: 'Leibniz Gregory series pi/4, Wallis product 1656 Arithmetica Infinitorum, Vandermonde convolution identity, orbit-stabilizer theorem, class equation conjugacy classes S4 A5',
    when: '2026-09-05',
    found: 'The class equation is standard, but THE SEARCH RETURNED WRONG ARITHMETIC FOR BOTH GROUPS and the values here were computed instead. S4 is 1 + 6 + 8 + 3 + 6 = 24; the search gave 1+6+8+6, which is 21 and silently drops the double-transposition class. A5 is 1 + 15 + 20 + 12 + 12 = 60; the search gave 1+60+24, which is not a class equation at all. The 24 five-cycles SPLITTING into two classes of 12 in A5 is precisely why A5 is simple, and it is the part a wrong sum erases. (https://en.wikipedia.org/wiki/Conjugacy_class)' },
  { theorem: 'geometric series closed form',
    searched: 'geometric series closed form, reflected binary Gray code Frank Gray 1947 single bit, Euler pentagonal number theorem partition recurrence, Dirichlet unit theorem real quadratic Pell',
    when: '2026-09-05',
    found: 'The closed form: the partial sum is (1 - x^(n+1))/(1 - x) and the infinite sum is 1/(1 - x) for |x| < 1. Elementary and ancient — the finite form is in Euclid IX.35 (https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX35.html). (https://en.wikipedia.org/wiki/Geometric_series)' },
  { theorem: 'reflected Gray code single-bit',
    searched: 'geometric series closed form, reflected binary Gray code Frank Gray 1947 single bit, Euler pentagonal number theorem partition recurrence, Dirichlet unit theorem real quadratic Pell',
    when: '2026-09-05',
    found: 'Frank Gray, Bell Labs, patent application 1947 (granted 1953): an ordering of the 2^n binary strings in which consecutive strings differ in exactly one bit, named the REFLECTED binary code for its recursive construction. The single-bit property is what makes it error-tolerant in encoders. (https://en.wikipedia.org/wiki/Gray_code)' },
  { theorem: 'partition recurrence from the pentagonal theorem',
    searched: 'geometric series closed form, reflected binary Gray code Frank Gray 1947 single bit, Euler pentagonal number theorem partition recurrence, Dirichlet unit theorem real quadratic Pell',
    when: '2026-09-05',
    found: 'Euler pentagonal number theorem gives the partition recurrence p(n) = p(n-1) + p(n-2) - p(n-5) - p(n-7) + ..., with signs and gaps set by the generalised pentagonal numbers (3m^2 + m)/2. Obtained by multiplying the partition generating function by Euler product. (https://en.wikipedia.org/wiki/Pentagonal_number_theorem)' },
  { theorem: 'the unit group ℤ[√D]* is infinite',
    searched: 'geometric series closed form, reflected binary Gray code Frank Gray 1947 single bit, Euler pentagonal number theorem partition recurrence, Dirichlet unit theorem real quadratic Pell',
    when: '2026-09-05',
    found: 'Dirichlet unit theorem: the unit group of the ring of integers of a number field has rank r1 + r2 - 1. For a REAL quadratic field that rank is 1, so the unit group is infinite — a fundamental unit and its powers — and the theory is essentially that of Pell equation. For an imaginary quadratic field the rank is 0 and the units are finite, which is the contrast the row rests on. (https://en.wikipedia.org/wiki/Dirichlet%27s_unit_theorem)' },
  // ── Wave tick 2026-09-05 (seventh): nine more bounded rows, two searches — four inequalities and
  // five from number theory. One row came out RIGHT where the search was loose: the Eisenstein
  // splitting row says p = 1 (mod 3), and several sources say splits iff p = 3 or p = 1 (mod 3),
  // folding ramification into splitting. The narrower wording is kept.
  { theorem: 'AM-GM inequality',
    searched: 'AM-GM inequality Cauchy 1821 forward-backward induction, Cauchy-Schwarz-Bunyakovsky, Hardy-Littlewood-Polya rearrangement 1929, Kraft-McMillan inequality prefix codes 1949',
    when: '2026-09-05',
    found: 'The arithmetic-geometric mean inequality. First written proof by Augustin-Louis Cauchy (1821, Cours d Analyse), by forward-backward induction — the argument now called Cauchy induction. Sometimes simply the Cauchy inequality. (https://en.wikipedia.org/wiki/AM–GM_inequality)' },
  { theorem: 'Cauchy-Schwarz inequality',
    searched: 'AM-GM inequality Cauchy 1821 forward-backward induction, Cauchy-Schwarz-Bunyakovsky, Hardy-Littlewood-Polya rearrangement 1929, Kraft-McMillan inequality prefix codes 1949',
    when: '2026-09-05',
    found: 'THE COMMON NAME DROPS A CONTRIBUTOR. Cauchy (1821) published it for sums; Bunyakovsky (1859) and Schwarz (1888) published the integral form independently, and the fuller name Cauchy-Bunyakovsky-Schwarz is standard in the Russian and much of the European literature. (https://en.wikipedia.org/wiki/Cauchy–Schwarz_inequality)' },
  { theorem: 'rearrangement inequality',
    searched: 'AM-GM inequality Cauchy 1821 forward-backward induction, Cauchy-Schwarz-Bunyakovsky, Hardy-Littlewood-Polya rearrangement 1929, Kraft-McMillan inequality prefix codes 1949',
    when: '2026-09-05',
    found: 'Hardy, Littlewood and Polya (1929), and stated in their Inequalities: a sum of products is maximised when both sequences are similarly ordered and minimised when oppositely ordered. (https://en.wikipedia.org/wiki/Rearrangement_inequality)' },
  { theorem: 'Kraft inequality for prefix codes',
    searched: 'AM-GM inequality Cauchy 1821 forward-backward induction, Cauchy-Schwarz-Bunyakovsky, Hardy-Littlewood-Polya rearrangement 1929, Kraft-McMillan inequality prefix codes 1949',
    when: '2026-09-05',
    found: 'A CHAIN OF CREDIT, and the fifth this week where a name understates. Kraft (1949) published it for prefix codes and ATTRIBUTES the underlying analysis to Raymond Redheffer. McMillan (1956) proved it independently for all uniquely decodable codes, and credits the prefix version to a spoken observation by Joseph Doob in 1955. Hence Kraft-McMillan. (https://en.wikipedia.org/wiki/Kraft–McMillan_inequality)' },
  { theorem: 'Möbius identity Σ_{d|n} μ(d) = [n=1]',
    searched: 'Mobius sum over divisors indicator, primitive roots mod prime Gauss 1801, Midy theorem 1836 repeating decimals, Fermat two squares p = 1 mod 4, primes in Eisenstein integers',
    when: '2026-09-05',
    found: 'The sum of the Mobius function over the divisors of n is 1 at n = 1 and 0 otherwise — the multiplicative identity underlying Mobius inversion. See DLMF section 27.6 (https://dlmf.nist.gov/27.6 — the identity is 27.6.2 specialised to f ≡ 1; the section does not print it literally). (https://en.wikipedia.org/wiki/Möbius_function)' },
  { theorem: 'primitive roots exist mod every prime',
    searched: 'Mobius sum over divisors indicator, primitive roots mod prime Gauss 1801, Midy theorem 1836 repeating decimals, Fermat two squares p = 1 mod 4, primes in Eisenstein integers',
    when: '2026-09-05',
    found: 'Introduced by Euler; the existence of a primitive root modulo an arbitrary prime was proved by Gauss (1801, Disquisitiones). More generally a primitive root exists modulo n exactly for n = 1, 2, 4, p^k and 2p^k with p an odd prime. (https://en.wikipedia.org/wiki/Primitive_root_modulo_n)' },
  { theorem: 'Midy’s theorem on repeating decimals',
    searched: 'Mobius sum over divisors indicator, primitive roots mod prime Gauss 1801, Midy theorem 1836 repeating decimals, Fermat two squares p = 1 mod 4, primes in Eisenstein integers',
    when: '2026-09-05',
    found: 'Etienne Midy (1836, De quelques proprietes des nombres et des fractions decimales periodiques): for a prime p > 5 whose reciprocal has even period 2a, splitting the repetend into two blocks of length a and adding them gives 10^a - 1. The example is 1/7: 142 + 857 = 999. (https://en.wikipedia.org/wiki/Midy%27s_theorem)' },
  { theorem: 'sum of two squares criterion (general n)',
    searched: 'Mobius sum over divisors indicator, primitive roots mod prime Gauss 1801, Midy theorem 1836 repeating decimals, Fermat two squares p = 1 mod 4, primes in Eisenstein integers',
    when: '2026-09-05',
    found: 'Fermat theorem on sums of two squares: an odd prime is a sum of two squares exactly when p = 1 (mod 4). Stated by Fermat, first published proof by Euler. The general-n criterion follows from the prime case with multiplicativity. (https://en.wikipedia.org/wiki/Fermat%27s_theorem_on_sums_of_two_squares)' },
  { theorem: 'prime splits in ℤ[ω] iff p ≡ 1 (mod 3)',
    searched: 'Mobius sum over divisors indicator, primitive roots mod prime Gauss 1801, Midy theorem 1836 repeating decimals, Fermat two squares p = 1 mod 4, primes in Eisenstein integers',
    when: '2026-09-05',
    found: 'A rational prime SPLITS in the Eisenstein integers exactly when p = 1 (mod 3); p = 2 (mod 3) is inert and 3 RAMIFIES, since 3 is an associate of (1 - omega)^2. The row is right as stated: several sources phrase this as splits iff p = 3 or p = 1 (mod 3), which folds ramification into splitting. Keeping the row narrower wording rather than adopting the looser one. (https://en.wikipedia.org/wiki/Eisenstein_integer)' },
  // ── Wave tick 2026-09-05 (sixth): the last six bounded rows, two searches. bounded reaches zero for
  // the second time, and again because it was WORKED rather than because none exists — 346 rows remain
  // undeclared, and a row arriving in bounded is a row somebody should search.
  { theorem: 'unit group (ℤ/9)*',
    searched: 'unit group of Z/9Z cyclic order 6, commutativity independent of the group axioms smallest non-abelian S3, rational root theorem, group of prime order is cyclic Lagrange',
    when: '2026-09-05',
    found: 'The unit group of Z/9Z is {1,2,4,5,7,8} under multiplication, cyclic of order 6 and isomorphic to Z/6Z. A standard instance of the structure of (Z/nZ)* — cyclic exactly for n = 1, 2, 4, p^k and 2p^k for odd prime p. (https://en.wikipedia.org/wiki/Multiplicative_group_of_integers_modulo_n)' },
  { theorem: 'commutativity independent of group axioms',
    searched: 'unit group of Z/9Z cyclic order 6, commutativity independent of the group axioms smallest non-abelian S3, rational root theorem, group of prime order is cyclic Lagrange',
    when: '2026-09-05',
    found: 'Commutativity is an axiom SEPARATE from the group axioms: closure, associativity, identity and inverses do not entail it, and the smallest witness is the non-abelian group of order 6 — S3, equivalently the dihedral group D3. Standard, and the row is stating an independence result rather than a theorem of group theory. (https://en.wikipedia.org/wiki/Abelian_group)' },
  { theorem: 'rational root theorem',
    searched: 'unit group of Z/9Z cyclic order 6, commutativity independent of the group axioms smallest non-abelian S3, rational root theorem, group of prime order is cyclic Lagrange',
    when: '2026-09-05',
    found: 'A rational root p/q of an integer polynomial, in lowest terms, has p dividing the constant term and q dividing the leading coefficient. Classical, and the standard first sieve for roots. (https://en.wikipedia.org/wiki/Rational_root_theorem)' },
  { theorem: 'prime-order groups are cyclic (from Cauchy)',
    searched: 'unit group of Z/9Z cyclic order 6, commutativity independent of the group axioms smallest non-abelian S3, rational root theorem, group of prime order is cyclic Lagrange',
    when: '2026-09-05',
    found: 'For prime p every group of order p is cyclic, and EVERY non-identity element generates: by Lagrange each has order dividing p, hence order p. The row credits Cauchy; the argument needs only Lagrange, and that difference is the kind of thing searching turns up. (https://en.wikipedia.org/wiki/Lagrange%27s_theorem_%28group_theory%29)' },
  { theorem: 'Schur number S(2) = 4',
    searched: 'Schur number S(2)=4 sum-free partition Schur 1916, ideal gas law deviation real gases van der Waals compressibility factor',
    when: '2026-09-05',
    found: 'Issai Schur introduced these in 1916 — several sources say 1917 — and S(2) = 4: the integers 1..4 split into two sum-free sets and 1..5 do not. See Wolfram MathWorld, Schur Number (https://mathworld.wolfram.com/SchurNumber.html), and Chappelon on modular Schur numbers.' },
  { theorem: 'ideal gas law non-universal (chemistry)',
    searched: 'Schur number S(2)=4 sum-free partition Schur 1916, ideal gas law deviation real gases van der Waals compressibility factor',
    when: '2026-09-05',
    found: 'Real gases deviate from PV = nRT, measured by the compressibility factor Z = PV/RT, which is 1 only in the ideal limit. Johannes van der Waals (1873) added constants a for intermolecular attraction and b for molecular volume; deviation grows with pressure and near condensation. The row claim of non-universality is the standard textbook position, not a novel one. (https://en.wikipedia.org/wiki/Compressibility_factor)' },
  // ── Wave tick 2026-09-05 (fifth): eight more bounded rows, two searches plus one COMPUTATION. The
  // Frobenius row is the interesting one: the search attributed the concept and did NOT confirm the
  // specific value, so the value was computed here instead of cited. A number a search cannot confirm
  // is not thereby unattributable — it may simply not be a literature question.
  { theorem: 'Matrix-Tree theorem (Kirchhoff)',
    searched: 'Kirchhoff matrix-tree theorem 1847 spanning trees Laplacian cofactor, De Bruijn sequence every window exactly once, hockey-stick binomial identity, Catalan bijection Dyck paths binary trees',
    when: '2026-09-05',
    found: 'Gustav Kirchhoff (1847): the number of spanning trees of a graph is any cofactor of its Laplacian. It GENERALISES Cayley formula, which is already attributed in this ledger to Borchardt 1860 — the fourth pair of rows here that turn out to be linked. (https://en.wikipedia.org/wiki/Kirchhoff%27s_theorem)' },
  { theorem: 'De Bruijn sequence exact-window',
    searched: 'Kirchhoff matrix-tree theorem 1847 spanning trees Laplacian cofactor, De Bruijn sequence every window exactly once, hockey-stick binomial identity, Catalan bijection Dyck paths binary trees',
    when: '2026-09-05',
    found: 'Named for Nicolaas Govert de Bruijn: a cyclic sequence over a k-letter alphabet in which every length-n word occurs exactly once. Constructed as an Eulerian circuit in the de Bruijn graph. (https://en.wikipedia.org/wiki/De_Bruijn_sequence)' },
  { theorem: 'hockey-stick identity',
    searched: 'Kirchhoff matrix-tree theorem 1847 spanning trees Laplacian cofactor, De Bruijn sequence every window exactly once, hockey-stick binomial identity, Catalan bijection Dyck paths binary trees',
    when: '2026-09-05',
    found: 'The hockey-stick identity on binomial coefficients: a diagonal sum in Pascal triangle equals the entry below and across, the shape giving the name. Classical; standard exercise in Rosen, Discrete Mathematics. (https://en.wikipedia.org/wiki/Hockey-stick_identity)' },
  { theorem: 'Catalan bijection Dyck = trees = formula',
    searched: 'Kirchhoff matrix-tree theorem 1847 spanning trees Laplacian cofactor, De Bruijn sequence every window exactly once, hockey-stick binomial identity, Catalan bijection Dyck paths binary trees',
    when: '2026-09-05',
    found: 'The standard bijections among Dyck paths of semilength n, binary trees with n vertices and plane trees with n edges, all counted by the Catalan numbers. The plane-tree correspondence is preorder traversal. (https://en.wikipedia.org/wiki/Catalan_number)' },
  { theorem: 'Legendre three-square theorem',
    searched: 'Legendre three-square theorem 4^a(8b+7), Lucas theorem binomial mod p 1878, Catalan conjecture Mihailescu 2002, Frobenius number numerical semigroup',
    when: '2026-09-05',
    found: 'Legendre three-square theorem: n is a sum of three squares exactly when n is NOT of the form 4^a(8b+7). Formalised in the Archive of Formal Proofs, entry Three_Squares (https://www.isa-afp.org/entries/Three_Squares.html). (https://en.wikipedia.org/wiki/Legendre%27s_three-square_theorem)' },
  { theorem: 'Lucas theorem for binomials mod p',
    searched: 'Legendre three-square theorem 4^a(8b+7), Lucas theorem binomial mod p 1878, Catalan conjecture Mihailescu 2002, Frobenius number numerical semigroup',
    when: '2026-09-05',
    found: 'Edouard Lucas (1878): a binomial coefficient modulo a prime p is the product of the binomials of the base-p digits. Surveyed in Mestrovic, Lucas theorem: its generalizations, extensions and applications 1878-2014, arXiv:1409.3820 (https://arxiv.org/abs/1409.3820). (https://en.wikipedia.org/wiki/Lucas%27s_theorem)' },
  { theorem: 'Catalan conjecture 8 and 9 to 10⁶',
    searched: 'Legendre three-square theorem 4^a(8b+7), Lucas theorem binomial mod p 1878, Catalan conjecture Mihailescu 2002, Frobenius number numerical semigroup',
    when: '2026-09-05',
    found: 'Conjectured by Eugene Charles Catalan (1844) and proved by Preda Mihailescu (2002, doi:10.1515/crll.2004.048): 8 and 9 are the only consecutive perfect powers. Correctly Mihailescu theorem. NOTE the row states a bound to 10^6, which is a computation and not the theorem — the theorem is unconditional. (https://en.wikipedia.org/wiki/Catalan%27s_conjecture)' },
  { theorem: 'Frobenius number of (6,9,20) is 43',
    searched: 'Legendre three-square theorem 4^a(8b+7), Lucas theorem binomial mod p 1878, Catalan conjecture Mihailescu 2002, Frobenius number numerical semigroup',
    when: '2026-09-05',
    found: 'The Frobenius number of a numerical semigroup — the largest integer not representable as a non-negative combination of the generators, defined when their gcd is 1 — is classical. THE SPECIFIC VALUE WAS NOT FOUND IN THE LITERATURE AND IS NOT A CITATION: it is a computation, and it was verified here rather than trusted. gcd(6,9,20)=1; the largest non-representable integer is 43; and the six consecutive integers after it are all representable, which with 6 as the least generator settles that nothing beyond is non-representable. 22 non-representable integers in total. (https://en.wikipedia.org/wiki/Coin_problem)' },
  // ── Wave tick 2026-09-05 (fourth): seven more bounded rows, two searches. Pick and Viviani are the
  // two the previous tick REFUSED to attribute because the geometry search had not reached them; they
  // are closed here by searching them directly, which is the same completion the regular-tilings row
  // got two ticks ago. A refusal is only right if it is followed.
  { theorem: 'Pick’s theorem Area = I + B/2 − 1',
    searched: 'Pick theorem 1899 lattice polygon area I + B/2 - 1 Viviani equilateral triangle constant sum of distances altitude',
    when: '2026-09-05',
    found: 'Georg Alexander Pick (1899): for a simple lattice polygon the area is I + B/2 - 1, with I interior and B boundary lattice points. (https://en.wikipedia.org/wiki/Pick%27s_theorem)' },
  { theorem: 'Viviani constant distance sum',
    searched: 'Pick theorem 1899 lattice polygon area I + B/2 - 1 Viviani equilateral triangle constant sum of distances altitude',
    when: '2026-09-05',
    found: 'Vincenzo Viviani: the sum of the perpendicular distances from any interior point of an equilateral triangle to its three sides equals the altitude — constant, independent of the point. (https://en.wikipedia.org/wiki/Viviani%27s_theorem)' },
  { theorem: 'Bézout identity via extended Euclid',
    searched: 'Bezout identity extended Euclid, Euclid lemma prime divides product, Legendre de Polignac formula exponent of prime in factorial, Kummer 1852 carries, 561 smallest Carmichael number',
    when: '2026-09-05',
    found: 'Bezout identity: for integers a and b with gcd d there are integers x, y with ax + by = d, and the extended Euclidean algorithm computes them alongside the gcd. (https://en.wikipedia.org/wiki/Bézout%27s_identity and https://en.wikipedia.org/wiki/Greatest_common_divisor)' },
  { theorem: 'Euclid lemma p | ab ⇒ p | a or p | b',
    searched: 'Bezout identity extended Euclid, Euclid lemma prime divides product, Legendre de Polignac formula exponent of prime in factorial, Kummer 1852 carries, 561 smallest Carmichael number',
    when: '2026-09-05',
    found: 'Euclid lemma: if a prime p divides ab then p divides a or p divides b. The modern proof goes through Bezout identity — which was unknown in Euclid time, so the row beside this one in this ledger is the tool its own standard proof now uses. (https://en.wikipedia.org/wiki/Euclid%27s_lemma)' },
  { theorem: 'Legendre prime-power formula for n!',
    searched: 'Bezout identity extended Euclid, Euclid lemma prime divides product, Legendre de Polignac formula exponent of prime in factorial, Kummer 1852 carries, 561 smallest Carmichael number',
    when: '2026-09-05',
    found: 'Legendre formula for the p-adic valuation of n!: the sum of floor(n / p^k), necessarily finite. Named for Adrien-Marie Legendre and ALSO known as de Polignac formula — the third attribution in this ledger sharper than its common name, after Borchardt for Cayley and Cauchy-Frobenius for Burnside. (https://en.wikipedia.org/wiki/Legendre%27s_formula)' },
  { theorem: 'Kummer carry theorem',
    searched: 'Bezout identity extended Euclid, Euclid lemma prime divides product, Legendre de Polignac formula exponent of prime in factorial, Kummer 1852 carries, 561 smallest Carmichael number',
    when: '2026-09-05',
    found: 'Ernst Kummer (1852): the p-adic valuation of a binomial coefficient equals the number of CARRIES when m is added to n - m in base p. Directly refines Legendre formula beside it. (https://en.wikipedia.org/wiki/Kummer%27s_theorem)' },
  { theorem: '561 is the smallest Carmichael number',
    searched: 'Bezout identity extended Euclid, Euclid lemma prime divides product, Legendre de Polignac formula exponent of prime in factorial, Kummer 1852 carries, 561 smallest Carmichael number',
    when: '2026-09-05',
    found: '561 = 3 x 11 x 17 is the smallest Carmichael number — composite yet passing the Fermat test to every base coprime to it. Characterised by Korselt criterion: squarefree, odd, and (p-1) divides (n-1) for every prime factor p. (https://en.wikipedia.org/wiki/Carmichael_number)' },
  // ── Wave tick 2026-09-05 (third): nine of the thirty newly-declared bounded rows, two searches,
  // two clusters. NOT included: Pick and Viviani were in the geometry batch and the search returned
  // neither, saying so explicitly — so they stay bounded rather than being attributed from a search
  // that did not reach them. Same refusal as `exactly 3 regular tilings` two ticks ago, which was
  // right, and which was then closed properly by searching the other side.
  { theorem: 'Ptolemy cyclic-quadrilateral identity',
    searched: 'classical Euclidean geometry theorems attributions Ptolemy cyclic quadrilateral Napoleon triangle Heron area Ceva Menelaus',
    when: '2026-09-05',
    found: 'Ptolemy (Claudius Ptolemaeus, 2nd century): in a cyclic quadrilateral the product of the diagonals equals the sum of the products of opposite sides. He used it to build his table of chords. (https://en.wikipedia.org/wiki/Ptolemy%27s_theorem)' },
  { theorem: 'Napoleon triangle theorem',
    searched: 'classical Euclidean geometry theorems attributions Ptolemy cyclic quadrilateral Napoleon triangle Heron area Ceva Menelaus',
    when: '2026-09-05',
    found: 'The Napoleon configuration, commonly attributed to Napoleon Bonaparte (1769-1821), an amateur geometer — an attribution the literature treats as traditional rather than documented. (https://en.wikipedia.org/wiki/Napoleon%27s_theorem)' },
  { theorem: 'Ceva theorem (concurrent cevians)',
    searched: 'classical Euclidean geometry theorems attributions Ptolemy cyclic quadrilateral Napoleon triangle Heron area Ceva Menelaus',
    when: '2026-09-05',
    found: 'Giovanni Ceva (1647-1734): a necessary and sufficient condition for three cevians through the vertices of a triangle to be concurrent. (https://en.wikipedia.org/wiki/Ceva%27s_theorem)' },
  { theorem: 'Menelaus theorem (transversal)',
    searched: 'classical Euclidean geometry theorems attributions Ptolemy cyclic quadrilateral Napoleon triangle Heron area Ceva Menelaus',
    when: '2026-09-05',
    found: 'Menelaus of Alexandria (70-130), for a transversal cutting the sides of a triangle. It was little known until Ceva rediscovered it in the seventeenth century — so the two rows beside each other here are historically linked. (https://en.wikipedia.org/wiki/Menelaus%27s_theorem)' },
  { theorem: 'Heron formula vs coordinate area',
    searched: 'classical Euclidean geometry theorems attributions Ptolemy cyclic quadrilateral Napoleon triangle Heron area Ceva Menelaus',
    when: '2026-09-05',
    found: 'Heron of Alexandria: the area of a triangle from its three sides, the first case of determining a convex polygon area from side lengths alone. (https://en.wikipedia.org/wiki/Heron%27s_formula)' },
  { theorem: 'Cauchy theorem on permutation groups',
    searched: 'finite group theory Cauchy theorem element of order p, class equation p-group nontrivial center, groups of order p squared abelian, Burnside orbit counting lemma attribution',
    when: '2026-09-05',
    found: 'Cauchy (1845): if a prime p divides the order of a finite group, the group contains an element of order p. Proved via the class equation. (https://en.wikipedia.org/wiki/Cauchy%27s_theorem_%28group_theory%29)' },
  { theorem: 'p-group nontrivial center (from class equation)',
    searched: 'finite group theory Cauchy theorem element of order p, class equation p-group nontrivial center, groups of order p squared abelian, Burnside orbit counting lemma attribution',
    when: '2026-09-05',
    found: 'Every nontrivial p-group has a nontrivial centre, and every nontrivial normal subgroup meets the centre nontrivially — the standard consequence of the class equation. (https://en.wikipedia.org/wiki/P-group)' },
  { theorem: 'order-p² groups are abelian (from p-group center)',
    searched: 'finite group theory Cauchy theorem element of order p, class equation p-group nontrivial center, groups of order p squared abelian, Burnside orbit counting lemma attribution',
    when: '2026-09-05',
    found: 'Every group of order p squared is abelian, following from the nontrivial centre of a p-group. Standard classification result. (https://en.wikipedia.org/wiki/P-group)' },
  { theorem: 'Burnside orbit-counting lemma (from orbit-stabilizer)',
    searched: 'finite group theory Cauchy theorem element of order p, class equation p-group nontrivial center, groups of order p squared abelian, Burnside orbit counting lemma attribution',
    when: '2026-09-05',
    found: 'NOT Burnside. First stated by Cauchy (1845) and proved by Frobenius; Burnside quoted it in his 1897 Theory of Groups of Finite Order without attribution, apparently believing it well known, and the name stuck. Correctly the Cauchy-Frobenius lemma. (https://en.wikipedia.org/wiki/Burnside%27s_lemma)' },
  // ── Wave tick 2026-09-05 (second): the SIX ROWS DECLARED BOUNDED, searched. The pool declaration
  // exists to identify which rows a search is well posed for; these are all six of them, and every
  // one found prior art. bounded therefore falls to zero — not because the rows were hard, but
  // because declaring the pool told me exactly which six to spend the searches on.
  { theorem: 'ζ(−1) = −1/12',
    searched: 'zeta(-1) = -1/12 analytic continuation Riemann 1859 Ramanujan summation regularisation of 1+2+3',
    when: '2026-09-05',
    found: 'Riemann (1859) established the analytic continuation of the zeta function to C minus {1}, and it is unique, so zeta(-1) = -1/12 is a value of that continuation. It is NOT a sum of the natural numbers, and the distinction is the whole of the literature: Ramanujan summation separates the divergent growth from the finite residue. See the survey From Ramanujan to renormalization, arXiv:2102.09371. (https://en.wikipedia.org/wiki/Riemann_zeta_function)' },
  { theorem: 'superstring D = 10 twice',
    searched: 'superstring critical dimension D = 10 conformal anomaly vanishing supersymmetric world-sheet ghosts',
    when: '2026-09-05',
    found: 'The critical dimension of the superstring is fixed by requiring the conformal anomaly to vanish: with (1,1) world-sheet superconformal symmetry the total central charge is (3/2)d - 26 + 11, which is zero at d = 10. The bosonic case gives 26 by the same argument and is already attributed in the row beside this one. Standard; see Friedan, Martinec and Shenker, Nucl. Phys. B271 (1986) 93. (https://en.wikipedia.org/wiki/Superstring_theory)' },
  { theorem: 'Catalan parity = Mersenne',
    searched: 'Catalan number parity odd if and only if n is a Mersenne number 2^k - 1 bijective proof involution binary trees',
    when: '2026-09-05',
    found: 'C_n is odd exactly when n = 2^k - 1. The bijective proof is an INVOLUTION on binary trees: descend to the first level holding a node whose subtrees differ, swap left and right at every node on that level, and the only fixed points are the complete trees, which exist precisely at n = 2^k - 1. Koshy, Parity and Primality of Catalan Numbers; OEIS A007013. Noted here because the proof is an involution with a counted fixed-point set, which is this corpus own subject. (https://en.wikipedia.org/wiki/Catalan_number)' },
  { theorem: 'non-integer dimension',
    searched: 'non-integer Hausdorff dimension fractal Koch curve log4/log3 box-counting Mandelbrot',
    when: '2026-09-05',
    found: 'Hausdorff dimension need not be an integer: the Koch curve has log 4 / log 3, about 1.26. Due to Hausdorff (1918) and Besicovitch; popularised by Mandelbrot. A caution worth carrying: the BOUNDARY of the Mandelbrot set has Hausdorff dimension exactly 2 (Shishikura 1998, doi:10.2307/121009), an integer, so fractal does not entail non-integer. (https://en.wikipedia.org/wiki/Hausdorff_dimension and https://en.wikipedia.org/wiki/Koch_snowflake)' },
  { theorem: 'hitting a prime is the inversion point — ℤ/pℤ is a field, inversion becomes total',
    searched: 'Z/nZ is a field if and only if n is prime, residue class invertible iff gcd(a,n)=1, Bezout',
    when: '2026-09-05',
    found: 'A residue class a in Z/nZ is invertible exactly when gcd(a, n) = 1, by Bezout. If n is prime every nonzero class qualifies, so Z/pZ is a field and inversion is total; if n = pq with 1 < p, q < n then neither p nor q is invertible. Elementary and standard — see any first course, e.g. Dummit and Foote section 7.6. (https://en.wikipedia.org/wiki/Modular_multiplicative_inverse)' },
  { theorem: 'reuse graph acyclic',
    searched: 'directed acyclic graph no directed cycle topological order exists dependency resolution',
    when: '2026-09-05',
    found: 'A directed graph is acyclic exactly when a topological order exists, and that ordering is what makes dependency resolution possible: for every edge u to v, u precedes v. Classical — Kahn (1962) and the depth-first formulation. THIS IS THE ROW A VOCABULARY HEURISTIC MISREADS as being about this repository because it contains the word graph and the word reuse; it is general graph theory, which is why the pool is declared rather than derived. (https://en.wikipedia.org/wiki/Topological_sorting)' },
  // ── Wave tick 2026-09-05: ten more world-subject rows, four searches, four clusters — the regular
  // 4-polytopes, the Catalan and Motzkin Hankel determinants, a combinatorics cluster (pentominoes,
  // Latin squares of order 4, Cayley trees, the birthday threshold) and a calendar cluster (Sothic,
  // Maya long count, Sumerian sexagesimal). Every one found prior art; none is claimed.
  //
  // MOVED ON THE SECOND PASS, AND THE REASON IS THE POINT. `exactly 3 regular tilings` was left
  // unclassified first time: the polytope search had returned the ADJACENT fact — only three regular
  // polytopes survive in dimension five and above — and attributing one to a search that found the
  // other is how a ledger fills with citations nobody checked.
  //
  // Searched properly, the two turn out to be reflections of each other rather than neighbours. The
  // count of regular figures is 3 at the bottom (the triangular, square and hexagonal tilings are the
  // only regular tilings of the Euclidean plane) and 3 at the top (simplex, cube and cross-polytope,
  // in every dimension from five up), and it SWELLS in between: 5 Platonic solids in dimension three,
  // 6 regular polytopes in dimension four. Exceptional in the middle, constant on both sides — which
  // is the shape this corpus keeps finding, and it was sitting inside a row I had declined to move.
  //
  // The refusal was still right. What was wrong was stopping there instead of searching the other
  // side.
  { theorem: 'exactly 3 regular tilings',
    searched: 'exactly three regular tilings of the plane triangular square hexagonal only regular tilings Euclidean plane',
    when: '2026-09-05',
    found: 'The triangular, square and hexagonal tilings are the only regular tilings of the Euclidean plane — classical, and the planar case of the same classification Schlafli carried into higher dimensions. Its reflection is the dimension-five-and-above case, where exactly three regular polytopes survive (simplex, cube, cross-polytope); the count is exceptional only in dimensions three and four, at 5 and 6. (https://en.wikipedia.org/wiki/Euclidean_tilings_by_convex_regular_polygons)' },
  { theorem: 'exactly 6 regular 4-polytopes',
    searched: 'Schlafli six regular convex 4-polytopes classification 5-cell 24-cell 600-cell dimensions five and above',
    when: '2026-09-05',
    found: 'Schlafli (1852, Theorie der vielfachen Kontinuitat, published 1901) classified the convex regular 4-polytopes and found exactly six: the 5-cell, 8-cell, 16-cell, 24-cell, 120-cell and 600-cell. Five are analogues of Platonic solids; the 24-cell has no three-dimensional counterpart. In dimension five and above only three survive. (https://en.wikipedia.org/wiki/Regular_4-polytope)' },
  { theorem: 'Hankel–Catalan determinants = 1',
    searched: 'Hankel determinant of Catalan numbers equals 1 Lindstrom Gessel Viennot lattice paths',
    when: '2026-09-05',
    found: 'The Hankel determinant of the Catalan numbers is 1, and likewise for the Motzkin numbers. Classical; proofs by the Lindstrom-Gessel-Viennot lemma over non-intersecting lattice paths, by orthogonal polynomials and continued fractions, and by LU decomposition. See Viennot on Motzkin path enumeration and the survey Hankel determinants of Catalan, Motzkin and Schroder numbers. (https://en.wikipedia.org/wiki/Catalan_number and https://en.wikipedia.org/wiki/Hankel_matrix)' },
  { theorem: 'Motzkin Hankel determinants = 1',
    searched: 'Hankel determinant of Motzkin numbers equals 1 Viennot Motzkin paths orthogonal polynomials',
    when: '2026-09-05',
    found: 'The Hankel determinant of the Catalan numbers is 1, and likewise for the Motzkin numbers. Classical; proofs by the Lindstrom-Gessel-Viennot lemma over non-intersecting lattice paths, by orthogonal polynomials and continued fractions, and by LU decomposition. See Viennot on Motzkin path enumeration and the survey Hankel determinants of Catalan, Motzkin and Schroder numbers. (https://en.wikipedia.org/wiki/Catalan_number and https://en.wikipedia.org/wiki/Hankel_matrix)' },
  { theorem: 'exactly 12 pentominoes',
    searched: 'exactly 12 free pentominoes Golomb polyominoes 18 one-sided 63 fixed',
    when: '2026-09-05',
    found: 'Golomb (1954, doi:10.1080/00029890.1954.11988548, and Polyominoes, 1965) named and popularised them: there are exactly 12 free pentominoes, 18 one-sided and 63 fixed. The 12 are named for the letters they resemble (F I L P N, T U V W X Y Z). (https://en.wikipedia.org/wiki/Pentomino)' },
  { theorem: 'exactly 576 Latin squares of order 4',
    searched: 'number of Latin squares of order 4 is 576 enumeration 1 2 12 576 161280',
    when: '2026-09-05',
    found: 'There are 576 Latin squares of order 4; the sequence for orders 1, 2, 3, 4, 5 is 1, 2, 12, 576, 161280 (OEIS A002860, https://oeis.org/A002860). Classical enumeration. (https://en.wikipedia.org/wiki/Latin_square)' },
  { theorem: 'Cayley n^(n−2) to n = 7',
    searched: 'Cayley formula n^(n-2) labelled trees Borchardt 1860 Prufer sequence matrix-tree',
    when: '2026-09-05',
    found: 'n^(n-2) labelled trees on n vertices. Due to Borchardt (1860) and extended by Cayley (1889), so the common name understates the attribution. Proofs by Prufer sequences, by Joyal, and by Kirchhoff via the matrix-tree theorem. (https://en.wikipedia.org/wiki/Cayley%27s_formula)' },
  { theorem: 'birthday threshold = 23',
    searched: 'birthday problem 23 people probability exceeds one half 50.7 percent 253 pairs',
    when: '2026-09-05',
    found: 'The birthday problem: with 23 people the probability of a shared birthday first exceeds one half, at about 50.7 percent, because 23 people form 253 pairs. Classical; commonly attributed to von Mises (1939), popularised by Feller. (https://en.wikipedia.org/wiki/Birthday_problem)' },
  { theorem: 'the Sothic cycle meshes the Egyptian civil year exactly — 1461 civil = 1460 Julian',
    searched: 'Sothic cycle 1461 Egyptian civil years equal 1460 Julian years Sirius heliacal rising Censorinus',
    when: '2026-09-05',
    found: 'The Sothic cycle is 1461 Egyptian civil years of 365 days, equal to 1460 Julian years of 365.25 days, after which the civil year realigns with the heliacal rising of Sirius. Described in antiquity by Censorinus, De Die Natali (238 CE). (https://en.wikipedia.org/wiki/Sothic_cycle)' },
  { theorem: 'the Maya long count is positional base-20 with a true zero — 13 baktun = 1 872 000 days',
    searched: 'Maya long count positional base-20 true zero baktun 144000 days 13 baktun 1872000',
    when: '2026-09-05',
    found: 'The Mesoamerican Long Count is positional base-20 (with the tun of 360 days breaking strict base-20) and uses a true zero. One baktun is 144000 days, so 13 baktun is 1872000 days, about 5125 tropical years — the Great Cycle. (https://en.wikipedia.org/wiki/Mesoamerican_Long_Count_calendar)' },
  { theorem: 'Sumer counts in base-60 — 3661 is 1:01:01 exactly',
    searched: 'Sumerian Babylonian sexagesimal base 60 origin divisors time angle measure',
    when: '2026-09-05',
    found: 'Sexagesimal counting originated with the Sumerians in the 3rd millennium BC and passed to the Babylonians; it survives in time, angle and coordinate measure. 3661 seconds is 1:01:01 exactly because 3661 = 1*3600 + 1*60 + 1. Its many divisors (2, 3, 4, 5) are the usual explanation for the base. (https://en.wikipedia.org/wiki/Sexagesimal)' },
  // ── Wave tick 2026-09-04: eight world-subject rows moved out of unclassified by REAL searches,
  // four queries covering four clusters. Every one found prior art, so every one is ATTRIBUTED and
  // none is claimed. That is the expected shape: these are named classical results, and a ledger
  // that turned them into claims would be worthless.
  { theorem: 'R(3,4) = 9',
    searched: 'Ramsey number R(3,4)=9 Greenwood Gleason 1955 combinatorial relations chromatic graphs',
    when: '2026-09-04',
    found: 'Greenwood & Gleason (1955), Combinatorial Relations and Chromatic Graphs, Canadian J. Math. 7, 1-7, doi:10.4153/cjm-1955-001-4 — established R(3,4)=9 together with R(3,5)=14 and R(4,4)=18. Surveyed in Radziszowski, Small Ramsey Numbers, Electron. J. Combin. DS1.' },
  { theorem: 'Graeco-Latin at 3,4,5 never 2',
    searched: 'Euler Graeco-Latin squares conjecture disproof Bose Shrikhande Parker order 6 impossible order 10 exists',
    when: '2026-09-04',
    found: 'Euler (1782) conjectured no Graeco-Latin square of order 4k+2; Tarry (1900) proved order 6 impossible by exhaustion; Bose, Shrikhande & Parker (1960), Further results on the construction of mutually orthogonal Latin squares and the falsity of Eulers conjecture, Canadian J. Math. 12, 189-203, doi:10.4153/cjm-1960-016-5, showed they exist at every order 4k+2 except 2 and 6. Existence at 3, 4 and 5 and non-existence at 2 are the classical small cases.' },
  { theorem: 'Petersen graph non-Hamiltonian',
    searched: 'Petersen graph non-Hamiltonian 1898 smallest hypohamiltonian cubic girth 5',
    when: '2026-09-04',
    found: 'Petersen (1898), Sur le theoreme de Tait, LIntermediaire des Mathematiciens 5, 225-227 — introduced as a counterexample in edge colouring; it is non-Hamiltonian, and deleting any vertex makes it Hamiltonian, so it is the smallest hypohamiltonian graph. (https://en.wikipedia.org/wiki/Petersen_graph)' },

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (fifth family). Extremal and probabilistic combinatorics.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (sixth family). Classical identities and algorithms.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (seventh family). Foundations, geometry, exact counts.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (eighth family). The science rows and two algebra rows.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (ninth family). Number theory, probability, social choice.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (tenth family). Quantum algorithms and enumeration.
  //
  // TWO ROWS OF THIS BATCH ARE DELIBERATELY LEFT UNCLASSIFIED. `cube has 10 two-colorings (from Burnside)`
  // and `Perrin primality signature` were searched and the query returned nothing usable. Recording that
  // as a search with found: null would move them to CLAIMED, and they are plainly not novel — cube
  // colourings under Burnside are textbook. A query that failed is not an absence of literature, and
  // treating it as one is claiming by silence with extra steps. They stay where they are.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (eleventh family). Quadratic rings and primality.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (twelfth family). Divisor functions and figurate sums.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (thirteenth family).
  //
  // TWO OF THESE ARE THE ROWS I REFUSED TO CLAIM TWO TICKS AGO. `Perrin primality signature` and
  // `cube has 10 two-colorings` came back empty then, and recording that as "searched, found nothing"
  // would have pushed both into CLAIMED. They were left unclassified instead, on the grounds that a
  // failed query is not an absent literature. Asked again with better terms, both have citations — which
  // is the outcome that judgement was protecting.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-07. The last two rows of this pool that name mathematics.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-07 (fourteenth family), AFTER A CORRECTION FROM TSVETAN.
  //
  // I had set these aside as "arguably philosophical" and left them undeclared. That was wrong, and the
  // objection was exact: leaving a row alone makes an UNEXAMINED row indistinguishable from an
  // examined-and-parked one. Silence dressed as a decision. Every one of them turned out to have
  // literature, and several have MORE than the row admits.

  // ── AUDIT OF THE 211 UNDECLARED, 2026-09-07. Two of these are the SAME THEOREM the registry states
  // twice under a suffixed title, and the ledger keys by exact name — so searching one left the other
  // sitting in the unclassified count as though it were a separate open question.

  // ── AUDIT OF THE 198 UNDECLARED, 2026-09-07. Read ALL of them this time, unfiltered, after the last
  // audit found my own grep was the bottleneck. The great majority are genuinely about this artifact —
  // the chat, the movie, the MCP, the animations, the site's own routing — but a seam of citable science
  // runs through them, and these four were sitting in it uncited.
  { theorem: 'every mixed state has a purification — mixedness is traced-away entanglement',
    searched: 'purification of a mixed state, Uhlmann theorem, partial trace of a pure state on a larger space',
    when: '2026-09-07',
    found: 'the purification postulate: for every mixed ρ there is a unit vector on a larger Hilbert space whose partial trace is ρ, unique up to reversible transformations on the purifying system. Uhlmann’s theorem is the fidelity counterpart — fidelity equals the maximal overlap of purifications. (https://en.wikipedia.org/wiki/Quantum_state_purification and https://en.wikipedia.org/wiki/Fidelity_of_quantum_states)' },
  { theorem: 'adiabatic quantum computation and annealing — the ground state tracked, the Ising solved',
    searched: 'adiabatic quantum computation Farhi 2000 quantum annealing ground state Hamiltonian interpolation',
    when: '2026-09-07',
    found: 'adiabatic quantum computation was proposed by Farhi et al. in 2000 (https://arxiv.org/abs/quant-ph/0001106) — a state evolves between an analytically solvable H₀ and a problem Hamiltonian H_p, staying in the ground state if the interpolation is slow enough relative to the gap.' },
  { theorem: 'the variational quantum eigensolver and QAOA — working hybrid solvers',
    searched: 'variational quantum eigensolver Peruzzo 2014 photonic processor, QAOA Farhi Goldstone Gutmann 2014',
    when: '2026-09-07',
    found: 'VQE is Peruzzo et al. (2014, doi:10.1038/ncomms5213), "A variational eigenvalue solver on a photonic quantum processor" — a parameterised circuit whose energy expectation a classical optimiser minimises. QAOA is Farhi, Goldstone and Gutmann (2014, https://arxiv.org/abs/1411.4028). Both are the named originals for the hybrid pattern this row describes.' },
  { theorem: 'private search ranked by Okapi BM25 — the industry-standard lexical ranking',
    searched: 'Okapi BM25 ranking function Robertson Sparck Jones probabilistic retrieval framework',
    when: '2026-09-07',
    found: 'BM25 comes from the probabilistic retrieval framework developed by Stephen Robertson, Karen Spärck Jones and others through the 1970s–80s, scoring by term-frequency saturation, document-length normalisation and RSJ inverse document frequency. The row’s "industry-standard" is accurate and now attributed. (https://en.wikipedia.org/wiki/Okapi_BM25)' },
  { theorem: 'A₇ is simple — the A₅ class-sum machine two sizes up',
    searched: 'alternating group A_n simple for n >= 5 Galois Jordan — same theorem as the A₇ row already attributed',
    when: '2026-09-07',
    found: 'identical to the attributed row `A₇ is simple`: Galois knew A_n is simple for n ≥ 5 and proved the A₅ case; Jordan and Dickson developed the general families. The suffix names the corpus’s proof route, not a different theorem. (https://en.wikipedia.org/wiki/Alternating_group)' },
  { theorem: 'A₈ is simple — the alternating ladder complete',
    searched: 'alternating group A_8 simple, A_8 isomorphic to PSL(4,2) — same theorem as the A₈ row already attributed',
    when: '2026-09-07',
    found: 'identical to the attributed row `A₈ is simple`: A_n is simple for n ≥ 5 (Galois; Jordan), and A₈ ≅ PSL(4,2) covers it twice over. The suffix is the corpus’s ladder, not a distinct result. (https://en.wikipedia.org/wiki/Alternating_group)' },

  // ── ATTRIBUTED FROM CITATIONS THIS LEDGER ALREADY HOLDS. Each was found in an earlier search whose
  // source states this row too; nothing new was queried, and saying so is the point.
  { theorem: 'units of ℤ[ω] are the six sixth-roots of unity',
    searched: 'Eisenstein integers unit group sixth roots of unity — the source cited for the ℤ[ω] Euclidean-domain row',
    when: '2026-09-07',
    found: 'the same source already cited here for ℤ[ω]: its unit group is the six sixth-roots of unity {±1, ±ω, ±ω²} — six, against ℤ[i]’s four. (https://en.wikipedia.org/wiki/Eisenstein_integer)' },
  { theorem: 'casting out nines: n ≡ digit sum (mod 9)',
    searched: 'casting out nines digit sum congruent mod 9 — the source cited for the digital-root closed form',
    when: '2026-09-07',
    found: 'the same fact behind the digital-root closed form already cited: a number and its digit sum leave the same remainder mod 9, which is why dr(n) = 1 + (n−1) mod 9. (https://en.wikipedia.org/wiki/Digital_root)' },
  { theorem: '8n+3 is always a sum of three squares (from Legendre)',
    searched: 'Legendre three-square theorem 4^a(8b+7) — 8n+3 is never of that form',
    when: '2026-09-07',
    found: 'a corollary of the Legendre three-square theorem already cited here: n is a sum of three squares iff n ≠ 4^a(8b+7). Since 8n+3 ≡ 3 (mod 8) it is never of that shape, so it always is such a sum. The row states the corollary; Legendre states the criterion. (https://en.wikipedia.org/wiki/Legendre%27s_three-square_theorem)' },
  { theorem: 'Möbius inversion recovers φ(n) = Σ_{d|n} μ(d)·(n/d)',
    searched: 'Mobius inversion applied to the totient, phi = mu convolved with identity',
    when: '2026-09-07',
    found: 'Möbius inversion (Möbius 1832, already cited here) applied to Gauss’s Σ_{d|n} φ(d) = n gives exactly φ(n) = Σ_{d|n} μ(d)·(n/d). Both halves are cited in this ledger already; this row is their composition. (https://en.wikipedia.org/wiki/Möbius_inversion_formula)' },
  { theorem: 'Three is the polyphase floor',
    searched: 'polyphase power three-phase constant rotating field Tesla 1888 Ferraris Dolivo-Dobrovolsky',
    when: '2026-09-07',
    found: 'N sources at 2πk/N produce a constant-magnitude rotating field — the polyphase principle, invented INDEPENDENTLY by Ferraris, Dolivo-Dobrovolsky, Wenström, Hopkinson, Stanley and Tesla in the late 1880s. Tesla’s US 381,968 (filed 1887, https://patents.google.com/patent/US381968A/en) is a polyphase motor. CAVEAT ON THE ROW’S TITLE: Tesla’s own original system was TWO-phase, and quadrature two-phase also yields a rotating field, so "three is the floor" is not what the literature says — three is where constant INSTANTANEOUS POWER and a neutral-free balanced system arrive. (https://en.wikipedia.org/wiki/Polyphase_system)' },
  { theorem: 'The polyphase harmonic law',
    searched: 'triplen harmonics three-phase third harmonic in phase add in neutral, harmonic phase sequence',
    when: '2026-09-07',
    found: 'in a three-phase system the 3rd harmonic and every multiple of it (6th, 9th, 12th, …) fall into phase across all three legs, so they ADD in the neutral instead of cancelling — the triplen phenomenon. Standard power-systems engineering. (https://en.wikipedia.org/wiki/Harmonics_%28electrical_power%29)' },
  { theorem: 'Only theorems can be trusted',
    searched: 'trusted computing base minimize what must be trusted, proof-carrying code Necula POPL 1997',
    when: '2026-09-07',
    found: 'the TCB principle: make the trusted set explicit and as SMALL as possible, since violating a security property requires subverting something inside it. Necula’s proof-carrying code (POPL ’97, doi:10.1145/263699.263712) is the sharper form — untrusted code ships a machine-checkable proof, and the host validates the proof rather than trusting the source. (https://en.wikipedia.org/wiki/Trusted_computing_base and https://en.wikipedia.org/wiki/Proof-carrying_code)' },
  { theorem: 'Security from theorems not axioms',
    searched: 'provable security reduction to hard problem versus cryptographic assumption critique',
    when: '2026-09-07',
    found: 'provable security proves a scheme secure BY REDUCTION to a hard problem — security is never absolute, it rests on the assumption. The critical literature (e.g. Koblitz–Menezes and the IACR "Critical Perspectives on Provable Security") is precisely about the lack of standards for what counts as a reasonable assumption, which is the row’s point about axioms. (https://en.wikipedia.org/wiki/Provable_security)' },
  { theorem: 'phase offsets never break global periodicity',
    searched: 'sum of periodic signals is periodic with period lcm of the component periods',
    when: '2026-09-07',
    found: 'if x₁ has period N₁ and x₂ has period N₂ then x₁ + x₂ is periodic with period lcm(N₁, N₂) — and a phase offset changes phase, not period, so it cannot alter that lcm. Standard signals-and-systems. (https://en.wikipedia.org/wiki/Least_common_multiple)' },
  { theorem: 'ladder animations are globally periodic',
    searched: 'least common multiple of periods superposition remains periodic divisor clocks',
    when: '2026-09-07',
    found: 'same principle: component periods that all divide a common cycle superpose to something periodic on that cycle, the period being the lcm or a divisor of it. (https://en.wikipedia.org/wiki/Least_common_multiple)' },
  { theorem: 'Inverse is not reverse',
    searched: 'twelve-tone row inversion versus retrograde distinct operations Schoenberg 48 row forms',
    when: '2026-09-07',
    found: 'in twelve-tone theory INVERSION reverses the direction of the intervals (reflecting pitch) while RETROGRADE reverses the order of the pitch classes (reflecting time). They are distinct operations, and with transposition they generate the 48 row forms — P, I, R, RI at twelve transpositions. (https://en.wikipedia.org/wiki/Tone_row)' },
  { theorem: 'Inversion negates the angle',
    searched: 'arg(1/z) = -arg(z) complex reciprocal, inverse of a rotation R(theta) is R(-theta)',
    when: '2026-09-07',
    found: 'elementary and standard: 1/z = z̄/|z|² so arg(1/z) = −arg(z), and in SO(2) the inverse of R(θ) is R(−θ). No single originator — these are textbook identities rather than a named result, which is why this row carries reference addresses and not an author. ADDRESSED 2026-09-28, one per clause: 1/z = z̄/|z|² at https://proofwiki.org/wiki/Reciprocal_of_Complex_Number_in_terms_of_Conjugate_and_Modulus ; arg(1/z) ≡ −arg(z) (mod 2π) at https://en.wikipedia.org/wiki/Argument_(complex_analysis) ; R(θ)⁻¹ = R(−θ), the inverse of a rotation being its transpose, at https://mathworld.wolfram.com/RotationMatrix.html' },
  { theorem: 'the 7-star IS 𝔽₂³',
    searched: 'Fano plane as the seven nonzero vectors of F_2^3, lines are 2-dimensional subspaces, |GL(3,2)| = 168',
    when: '2026-09-07',
    found: 'the Fano plane IS the projective space of 𝔽₂³: its 7 points are the 1-dimensional subspaces, one per nonzero vector (2³ − 1 = 7), and its lines are the 2-dimensional subspaces, each containing 2² − 1 = 3 nonzero vectors. The collineation group is GL(3,2) of order 168. (https://en.wikipedia.org/wiki/Fano_plane)' },
  { theorem: 'Zero has no inverse',
    searched: 'zero has no multiplicative inverse in a ring with 1 != 0, zero ring exception',
    when: '2026-09-07',
    found: 'standard: 0·a = 0 for every a, so 0·a = 1 is impossible whenever 1 ≠ 0. The zero ring, where 0 = 1, is the single degenerate exception — which the row names. (https://en.wikipedia.org/wiki/Zero_ring)' },
  { theorem: 'Perrin primality signature',
    searched: 'Perrin sequence pseudoprime Adams Shanks 1982 signature 271441, Grantham infinitely many',
    when: '2026-09-06',
    found: 'the Perrin condition P(n) ≡ 0 (mod n) is necessary for primes and NOT sufficient: Adams and Shanks (1982) found the smallest counterexample, 271441 = 521², and conjectured infinitely many. Jon Grantham PROVED there are infinitely many Perrin pseudoprimes in 2010 (doi:10.1016/j.jnt.2009.11.008), settling that conjecture. (https://en.wikipedia.org/wiki/Perrin_number)' },
  { theorem: 'cube has 10 two-colorings (from Burnside)',
    searched: 'number of distinct 2-colorings of cube faces under rotation Burnside lemma equals 10',
    when: '2026-09-06',
    found: 'averaging 2^(face-cycles) over the 24 proper rotations of the cube gives exactly 10 distinct two-colourings, against the 2⁶ = 64 unconstrained ones. A standard Burnside application. (https://en.wikipedia.org/wiki/Burnside%27s_lemma)' },
  { theorem: 'gcd·lcm = a·b on the sealed lcm',
    searched: 'gcd times lcm equals product ab theorem proof prime factorization min max exponents',
    when: '2026-09-06',
    found: 'gcd(a,b)·lcm(a,b) = ab for all positive a, b — provable from prime factorisations, since min(e,f) + max(e,f) = e + f at each prime, or via Bézout. (https://en.wikipedia.org/wiki/Least_common_multiple)' },
  { theorem: 'the sealed gcd is the maximal common divisor',
    searched: 'greatest common divisor is the largest common divisor Bezout identity ax + by = d',
    when: '2026-09-06',
    found: 'the gcd is by definition the largest of the common divisors, and Bézout’s identity gives integers x, y with ax + by = gcd(a,b) — the standard bridge between the maximality and the algorithm. (https://en.wikipedia.org/wiki/Greatest_common_divisor and https://en.wikipedia.org/wiki/Bézout%27s_identity)' },
  { theorem: 'two triangular numbers ↔ two squares of 4n+1',
    searched: 'n is a sum of two triangular numbers iff 4n+1 is a sum of two squares, Fermat 4n+1',
    when: '2026-09-06',
    found: 'the bridge rests on Fermat’s two-square theorem for primes ≡ 1 (mod 4); the triangular/square correspondence via 4n+1 is classical, and the modern q-series literature on mixed sums of squares and triangular numbers develops the same family. (https://en.wikipedia.org/wiki/Fermat%27s_theorem_on_sums_of_two_squares)' },
  { theorem: 'σ and τ are multiplicative',
    searched: 'sigma sum of divisors tau divisor count multiplicative arithmetic functions',
    when: '2026-09-06',
    found: 'both are multiplicative: τ counts divisors, σ sums them, and each factors over the prime-power decomposition. Standard elementary number theory. (https://en.wikipedia.org/wiki/Divisor_function)' },
  { theorem: 'σ is multiplicative',
    searched: 'sigma multiplicative sigma(p^k) = (p^(k+1)-1)/(p-1) prime power formula',
    when: '2026-09-06',
    found: 'σ is multiplicative with σ(p^k) = (p^(k+1) − 1)/(p − 1). NOTE: this row and `σ and τ are multiplicative` overlap — the second is contained in the first. Both are attributed here, but the registry carries the same fact twice, which the census counts twice. (https://en.wikipedia.org/wiki/Divisor_function)' },
  { theorem: 'quadratic residues form index-2 subgroup',
    searched: 'quadratic residues subgroup index 2 of (Z/pZ)* half the elements Legendre symbol multiplicative',
    when: '2026-09-06',
    found: 'for an odd prime p the nonzero quadratic residues form a subgroup of (ℤ/p)× of index 2 — exactly (p−1)/2 of them — and the Legendre symbol is the multiplicative character cutting that quotient. (https://en.wikipedia.org/wiki/Quadratic_residue)' },
  { theorem: 'Euclid’s construction of perfect numbers',
    searched: 'Euclid Elements IX.36 perfect number 2^(p-1)(2^p - 1) Mersenne prime',
    when: '2026-09-06',
    found: 'Euclid, Elements IX.36 (https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX36.html): if 2^p − 1 is prime then 2^(p−1)(2^p − 1) is perfect. The sufficiency half of what later became the Euclid–Euler theorem. (https://en.wikipedia.org/wiki/Euclid–Euler_theorem)' },
  { theorem: 'triangular–square bridge 8T_k+1 = (2k+1)²',
    searched: 'triangular number identity 8T + 1 is a perfect square (2k+1)^2 proof',
    when: '2026-09-06',
    found: 'the standard characterisation: n is triangular iff 8n + 1 is a perfect square, and the identity 8·k(k+1)/2 + 1 = 4k² + 4k + 1 = (2k+1)² is the one-line algebraic proof. (https://en.wikipedia.org/wiki/Triangular_number)' },
  { theorem: 'power-sum closed forms',
    searched: 'Faulhaber formula power sums closed form Bernoulli numbers Jacobi 1834',
    when: '2026-09-06',
    found: 'ANOTHER SPLIT EPONYM. The formula is named for Faulhaber, but the general expression with Bernoulli numbers was found by Jacob Bernoulli around 1700 and FIRST PROVED by Carl Gustav Jacobi in 1834. The individual closed forms for Σk, Σk² are far older. (https://en.wikipedia.org/wiki/Faulhaber%27s_formula)' },
  { theorem: 'telescoping sum n/(n+1)',
    searched: 'telescoping series 1/(k(k+1)) partial fractions sum n/(n+1)',
    when: '2026-09-06',
    found: 'standard: 1/(k(k+1)) = 1/k − 1/(k+1), so the partial sums telescope to 1 − 1/(n+1) = n/(n+1). (https://en.wikipedia.org/wiki/Telescoping_series)' },
  { theorem: 'units of ℤ[i] are exactly {±1,±i}',
    searched: 'Gaussian integers units plus minus 1 plus minus i norm one',
    when: '2026-09-06',
    found: 'the units of ℤ[i] are exactly ±1 and ±i, characterised by N(ε) = a² + b² = 1. Classical. (https://en.wikipedia.org/wiki/Gaussian_integer)' },
  { theorem: 'ℤ[i] is a Euclidean domain',
    searched: 'Gaussian integers form a Euclidean domain division algorithm norm',
    when: '2026-09-06',
    found: 'ℤ[i] is a Euclidean domain under the norm, hence a UFD — the standard result behind unique factorisation of Gaussian integers. (https://en.wikipedia.org/wiki/Gaussian_integer)' },
  { theorem: 'Eisenstein norm a²−ab+b² is multiplicative',
    searched: 'Eisenstein integers norm a^2 - ab + b^2 multiplicative valuation',
    when: '2026-09-06',
    found: 'for a + bω the norm is N = a² − ab + b², and it is a valuation on ℤ[ω] — multiplicativity is exactly what makes it one. (https://en.wikipedia.org/wiki/Eisenstein_integer)' },
  { theorem: 'ℤ[ω] is a Euclidean domain',
    searched: 'Eisenstein integers Euclidean domain unique factorization sixth roots of unity units',
    when: '2026-09-06',
    found: 'ℤ[ω] is a Euclidean domain under that norm, hence a UFD; its unit group is the six sixth-roots of unity {±1, ±ω, ±ω²} — larger than ℤ[i]’s four. (https://en.wikipedia.org/wiki/Eisenstein_integer)' },
  { theorem: 'Pell’s equation x²−Dy²=1 is solvable',
    searched: 'Lagrange 1768 proof Pell equation solvable for every non-square D continued fraction convergents',
    when: '2026-09-06',
    found: 'Lagrange gave the first rigorous proof of solvability in 1768 (published 1773): for every non-square D > 0 the continued-fraction convergents of √D yield a solution, and there are infinitely many. (https://en.wikipedia.org/wiki/Pell%27s_equation)' },
  { theorem: 'Lucas–Lehmer test for Mersenne primes',
    searched: 'Lucas 1878 Lehmer 1930 Mersenne primality test s_{p-1} ≡ 0 mod M_p',
    when: '2026-09-06',
    found: 'THE EPONYM SPLITS THE WORK. Lucas proposed two tests for Mersenne primality in 1878 but neither came with a complete proof; D. H. Lehmer stated AND PROVED the necessary-and-sufficient condition in 1930, as part of his PhD thesis. Both names are earned, for different things. (https://en.wikipedia.org/wiki/Lucas–Lehmer_primality_test)' },
  { theorem: 'order-(n−1) primality test',
    searched: 'Lucas 1876 primality test converse of Fermat little theorem element of order n-1',
    when: '2026-09-06',
    found: 'Lucas (1876): if a^(n−1) ≡ 1 (mod n) and a^((n−1)/p) ≢ 1 for every prime p | n−1, then n is prime — the converse of Fermat turned into a sufficient condition by an order argument. (https://en.wikipedia.org/wiki/Lucas_primality_test)' },
  { theorem: 'Stein’s binary gcd is equivalent to Euclid’s',
    searched: 'Stein binary GCD algorithm 1967 shifts subtraction equivalent to Euclidean algorithm',
    when: '2026-09-06',
    found: 'published in its modern form by the physicist and programmer Josef Stein in 1967; it replaces division with shifts, comparisons and subtraction, computing the same gcd as Euclid’s algorithm. (https://en.wikipedia.org/wiki/Binary_GCD_algorithm)' },
  { theorem: 'Bernstein–Vazirani one-query recovery',
    searched: 'Bernstein-Vazirani 1992 algorithm recover hidden bit string single query oracle',
    when: '2026-09-06',
    found: 'Bernstein and Vazirani (1992, doi:10.1145/167088.167097), extending Simon: the hidden string s with f(x) = x·s is recovered in ONE quantum query where classical needs n — a proven query-complexity separation.' },
  { theorem: 'interaction-free measurement',
    searched: 'Elitzur Vaidman bomb tester 1993 interaction-free measurement Mach-Zehnder dark detector',
    when: '2026-09-06',
    found: 'Elitzur and Vaidman (1993, doi:10.1007/BF00736012): a Mach–Zehnder interferometer whose dark detector never clicks when both arms are clear, but can click when one is blocked — establishing the blockage without a photon interacting with it.' },
  { theorem: 'surjection count three ways',
    searched: 'number of surjections k! S(n,k) inclusion exclusion Stirling second kind',
    when: '2026-09-06',
    found: 'the number of surjections from an n-set onto a k-set is k!·S(n,k), equal by inclusion–exclusion to Σ_i (−1)^i C(k,i)(k−i)^n. Standard enumerative combinatorics. (https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind)' },
  { theorem: 'Stirling first kind row identities',
    searched: 'Stirling numbers first kind signless permutations by cycle count row sum n factorial',
    when: '2026-09-06',
    found: 'the signless Stirling numbers of the first kind c(n,k) count permutations of n with exactly k cycles, so each row sums to n!; the signed row alternates to 0 for n ≥ 2. (https://en.wikipedia.org/wiki/Stirling_numbers_of_the_first_kind)' },
  { theorem: 'Wolstenholme congruence C(2p,p) ≡ 2 mod p³',
    searched: 'Wolstenholme theorem 1862 central binomial coefficient mod p^3, Babbage mod p^2',
    when: '2026-09-06',
    found: 'Wolstenholme (1862): C(2p−1, p−1) ≡ 1 (mod p³) for primes p ≥ 5 — equivalently C(2p,p) ≡ 2, since C(2p,p) = 2·C(2p−1,p−1). It strengthens Babbage’s 1819 congruence mod p², and the p ≥ 5 condition is real: it fails at p = 3. The row states that bound correctly. (https://en.wikipedia.org/wiki/Wolstenholme%27s_theorem)' },
  { theorem: 'Josephus survivor J(n)',
    searched: 'Josephus problem survivor position k=2 closed form 2(n - 2^floor(log2 n)) + 1',
    when: '2026-09-06',
    found: 'the classical Josephus problem; for k = 2 the survivor sits at 2r + 1 where r = n − 2^⌊log₂ n⌋, with the general case given by the recursion J(n,k) = (J(n−1,k) + k − 1) mod n + 1. (https://en.wikipedia.org/wiki/Josephus_problem)' },
  { theorem: 'Vieta formulas roots↔coefficients',
    searched: 'Vieta formulas relate polynomial coefficients to elementary symmetric functions of roots',
    when: '2026-09-06',
    found: 'named for François Viète (16th century), who derived them for positive roots: the coefficient of x^(n−k) is (−1)^k times the k-th elementary symmetric polynomial in the roots. (https://en.wikipedia.org/wiki/Vieta%27s_formulas)' },
  { theorem: 'Thales right angle in semicircle',
    searched: 'Thales theorem angle inscribed in a semicircle is a right angle converse',
    when: '2026-09-06',
    found: 'Thales’ theorem: if AC is a diameter and B is on the circle, angle ABC is right — and the converse holds, a right triangle’s hypotenuse is a diameter. (https://en.wikipedia.org/wiki/Thales%27s_theorem)' },
  { theorem: 'Monty Hall — switching wins 2/3',
    searched: 'Monty Hall problem Selvin 1975 vos Savant 1990 switching wins two thirds',
    when: '2026-09-06',
    found: 'posed in print by Steve Selvin (1975, doi:10.1080/00031305.1975.10479121 — the Letters to the Editor column the letter appears in; Crossref carries no per-letter record) and made famous by Marilyn vos Savant’s 1990 Parade column; switching raises the win probability from 1/3 to 2/3 under the standard host assumptions. (https://en.wikipedia.org/wiki/Monty_Hall_problem)' },
  { theorem: 'gambler’s ruin probability i/N',
    searched: 'gambler ruin fair game probability of reaching N before 0 equals i/N harmonic',
    when: '2026-09-06',
    found: 'the classical gambler’s ruin: in a fair game starting from i with total wealth N, P(reach N before 0) = i/N — the unique harmonic function on 0..N with those boundary values. (https://en.wikipedia.org/wiki/Gambler%27s_ruin)' },
  { theorem: 'collective transitivity fails (social choice)',
    searched: 'Condorcet paradox intransitive collective preference majority rule transitive individuals',
    when: '2026-09-06',
    found: 'the Condorcet paradox: individually transitive preferences can aggregate under majority rule into an intransitive collective ranking, A > B > C > A. Condorcet, 18th century; the modern general statement is Arrow’s impossibility theorem. (https://en.wikipedia.org/wiki/Condorcet_paradox and https://en.wikipedia.org/wiki/Arrow%27s_impossibility_theorem)' },
  { theorem: 'second supplement: 2 QR iff p ≡ ±1 mod 8',
    searched: 'second supplement quadratic reciprocity (2/p) = (-1)^((p^2-1)/8)',
    when: '2026-09-06',
    found: 'the second supplement to quadratic reciprocity: (2/p) = (−1)^((p²−1)/8), so 2 is a residue exactly when p ≡ ±1 (mod 8) and a non-residue when p ≡ ±3 (mod 8). (https://en.wikipedia.org/wiki/Quadratic_reciprocity)' },
  { theorem: 'velocity additivity non-universal (physics)',
    searched: 'Einstein 1905 relativistic velocity addition Galilean addition invalid Lorentz',
    when: '2026-09-06',
    found: 'Einstein (1905, doi:10.1002/andp.19053221004) derived the relativistic composition law from the relativity principle and the constancy of c; the Galilean transformations are incorrect and classical kinematics must be modified. The law keeps every composition below c. (https://en.wikipedia.org/wiki/Velocity-addition_formula)' },
  { theorem: 'no engine beats Carnot (thermodynamics)',
    searched: 'Carnot theorem 1824 maximum efficiency heat engine second law Clausius',
    when: '2026-09-06',
    found: 'Carnot (1824): no heat engine between two reservoirs exceeds the efficiency of a reversible one, η ≤ 1 − Tc/Th. Clausius and others later showed the theorem is equivalent to the second law’s entropy statement, which is the ΔS < 0 argument this row also uses. (https://en.wikipedia.org/wiki/Carnot%27s_theorem_%28thermodynamics%29)' },
  { theorem: 'blending inheritance refuted (biology)',
    searched: 'blending inheritance Fleeming Jenkin objection Mendel particulate inheritance variance halved',
    when: '2026-09-06',
    found: 'Fleeming Jenkin argued that under BLENDING inheritance a sexually reproducing population goes phenotypically homogeneous within a few generations — the objection to Darwin. Mendelian inheritance is PARTICULATE, so sexual reproduction does not diminish heritable variation. The variance-halving argument the row computes is Jenkin’s own. (https://en.wikipedia.org/wiki/Blending_inheritance)' },
  { theorem: 'determinant multiplicativity over 𝔽₃',
    searched: 'determinant multiplicative det(AB) = det(A)det(B) Cauchy 1812 Cauchy-Binet',
    when: '2026-09-06',
    found: 'Cauchy (1812): det(AB) = det(A)·det(B) for n×n matrices — part of his comprehensive treatment of determinants. The Cauchy–Binet formula generalises it, reducing to this when the factors are square. (https://en.wikipedia.org/wiki/Cauchy–Binet_formula)' },
  { theorem: '√2 continued-fraction convergents',
    searched: 'continued fraction convergents best rational approximation Lagrange; Pell equation x^2-2y^2 = ±1',
    when: '2026-09-06',
    found: 'Lagrange (1798): a best approximation of the first kind is a convergent or a semiconvergent, and convergents are the best approximations among denominators below a bound. The p² − 2q² = ±1 relation is the Fermat–Pell equation, whose positive solutions are exactly the convergents of √2. (https://en.wikipedia.org/wiki/Square_root_of_2 and https://en.wikipedia.org/wiki/Pell%27s_equation)' },
  { theorem: 'parallel postulate independent of incidence',
    searched: 'independence of the parallel postulate Beltrami model equiconsistency hyperbolic Euclidean',
    when: '2026-09-06',
    found: 'Beltrami first established independence by proving the equiconsistency of hyperbolic and Euclidean geometry; the Beltrami–Klein model satisfies all of Tarski’s axioms EXCEPT the Euclidean one. Independence is shown exactly as the row shows it — two models of the shared axioms that disagree on the postulate. (https://en.wikipedia.org/wiki/Parallel_postulate and https://en.wikipedia.org/wiki/Beltrami–Klein_model)' },
  { theorem: 'Sylvester–Gallai needs order axioms',
    searched: 'Sylvester-Gallai theorem fails over complex numbers ordered geometry Coxeter Pasch betweenness',
    when: '2026-09-06',
    found: 'the Sylvester–Gallai theorem FAILS over ℂ — finite point sets in ℂ² exist with no ordinary line — and Coxeter proved it within ordered geometry using only betweenness and Pasch’s axiom. Order is genuinely required, which is the row’s claim. (https://en.wikipedia.org/wiki/Sylvester–Gallai_theorem)' },
  { theorem: '8-puzzle has 9!/2 solvable states',
    searched: '15 puzzle 8 puzzle parity invariant Johnson Story half of permutations reachable',
    when: '2026-09-06',
    found: 'Johnson and Story (1879, doi:10.2307/2369492) showed permutation parity is invariant under a legal move, so exactly half the arrangements are reachable from the goal — 9!/2 = 181440 for the 8-puzzle. (https://en.wikipedia.org/wiki/15_puzzle)' },
  { theorem: 'eight riffles restore 52 cards',
    searched: 'perfect out-shuffle order multiplicative order of 2 mod 51, Diaconis Graham Kantor 1983',
    when: '2026-09-06',
    found: 'THE ROW IS NOT ABOUT THE FAMOUS SEVEN-SHUFFLE RESULT. Out-shuffles send position i to 2i (mod 2n−1), so a 52-card deck returns to order after ord₅₁(2) = 8 of them. Diaconis, Graham and Kantor determined the full shuffle group for all n in 1983 ("The Mathematics of Perfect Shuffles", doi:10.1016/0196-8858(83)90009-X). Bayer–Diaconis (1992), that seven RANDOM riffle shuffles suffice to randomise, is a different theorem about a different operation.' },
  { theorem: 'Collatz verified to 10⁴',
    searched: 'Collatz conjecture computational verification bound 2^68 2^71',
    when: '2026-09-06',
    found: 'the conjecture is OPEN. It has been verified computationally for every integer up to roughly 2^68 (Barina 2020, doi:10.1007/s11227-020-03368-x), with recent work extending the bound past 2^71. There is no theorem here to cite — only a verification record, and the record is enormously further out than this row reaches. (https://en.wikipedia.org/wiki/Collatz_conjecture)' },
  { theorem: 'exactly 5 groups of order 8',
    searched: 'classification groups of order 8 up to isomorphism C8 C4xC2 C2^3 D4 Q8',
    when: '2026-09-06',
    found: 'exactly five groups of order 8 up to isomorphism: ℤ₈, ℤ₄×ℤ₂, ℤ₂³ (abelian) and D₄, Q₈ (non-abelian). Classical and complete. (https://en.wikipedia.org/wiki/List_of_small_groups)' },
  { theorem: 'Nicomachus sum of cubes is a square',
    searched: 'Nicomachus theorem sum of first n cubes equals square of triangular number',
    when: '2026-09-06',
    found: 'Nicomachus of Gerasa (c. 60–120 CE), Introduction to Arithmetic, end of ch. 20: the sum of the first n cubes is the square of the n-th triangular number — the squared-triangular-number identity. (https://en.wikipedia.org/wiki/Squared_triangular_number)' },
  { theorem: 'Pythagorean parametrization is a bijection',
    searched: 'Euclid parametrization primitive Pythagorean triples m^2-n^2 2mn coprime opposite parity',
    when: '2026-09-06',
    found: 'Euclid, Elements X, Prop. 29: every primitive triple is (m²−n², 2mn, m²+n²) with gcd(m,n) = 1 and m, n of opposite parity — and that condition makes the parametrisation exactly once-onto. (https://en.wikipedia.org/wiki/Pythagorean_triple)' },
  { theorem: 'Möbius inversion and multiplicativity',
    searched: 'Mobius inversion formula 1832 Mobius function Dirichlet inverse multiplicative',
    when: '2026-09-06',
    found: 'August Ferdinand Möbius introduced the inversion formula into number theory in 1832; μ as the Dirichlet inverse of the constant 1, with Σ_{d|n} μ(d) = [n = 1], is the standard statement. (https://en.wikipedia.org/wiki/Möbius_inversion_formula)' },
  { theorem: 'Vandermonde determinant factorization',
    searched: 'Vandermonde determinant product of differences formula',
    when: '2026-09-06',
    found: 'the Vandermonde determinant equals Π_{i<j}(x_j − x_i) — classical, and the reason polynomial interpolation at distinct nodes is uniquely solvable. (https://en.wikipedia.org/wiki/Vandermonde_matrix)' },
  { theorem: 'Sheffer stroke (NAND) is complete',
    searched: 'Sheffer stroke NAND functional completeness 1913 Peirce 1880 Stamm',
    when: '2026-09-06',
    found: 'ATTRIBUTION IS OLDER THAN THE NAME. Charles Sanders Peirce found it around 1880 and never published; Edward Stamm published it two years before Henry Sheffer, whose 1913 paper the eponym follows (doi:10.1090/S0002-9947-1913-1500960-1). A single connective that is minimally functionally complete for two-valued propositional logic.' },
  { theorem: 'Havel–Hakimi graphicality',
    searched: 'Havel 1955 Hakimi 1962 degree sequence graphical recursive reduction',
    when: '2026-09-06',
    found: 'Havel (1955) and independently Hakimi (1962, doi:10.1137/0110037): a degree sequence is graphical iff the sequence obtained by the standard reduction is graphical — the recursion the row runs.' },
  { theorem: 'amicable pair 220 and 284',
    searched: 'amicable numbers 220 284 smallest pair Pythagoras Iamblichus',
    when: '2026-09-06',
    found: 'the smallest amicable pair, each the aliquot sum of the other; known to Pythagoras of Samos according to Iamblichus. 220’s proper divisors sum to 284 and 284’s to 220. (https://en.wikipedia.org/wiki/Amicable_numbers)' },
  { theorem: 'Waring g(3) = 9',
    searched: 'Waring problem g(3) = 9 Wieferich Kempner 1912 nine cubes',
    when: '2026-09-06',
    found: 'Wieferich and Kempner (1912) [Wieferich, Math. Ann. 66, 95-101, doi:10.1007/BF01450913; Kempner, Math. Ann. 72, 387-399, doi:10.1007/BF01456723]: g(3) = 9 — nine cubes suffice for EVERY natural number, and nine are needed, the extremal cases being 23 and 239. (https://en.wikipedia.org/wiki/Waring%27s_problem)' },
  { theorem: 'van der Waerden W(2,3) = 9',
    searched: 'van der Waerden number W(2,3) = 9 monochromatic three-term arithmetic progression',
    when: '2026-09-06',
    found: 'W(2,3) = 9 — one of only seven non-trivial van der Waerden numbers known. No 2-colouring of 1..9 avoids a monochromatic 3-term progression, and 1..8 admits one. Van der Waerden’s theorem (1927) gives existence; this value is exact. (https://en.wikipedia.org/wiki/Van_der_Waerden_number)' },
  { theorem: 'Mantel triangle-free maximum ⌊n²/4⌋',
    searched: 'Mantel theorem 1907 maximum edges triangle-free graph n^2/4 balanced bipartite',
    when: '2026-09-06',
    found: 'Mantel (1907): a triangle-free graph on n vertices has at most ⌊n²/4⌋ edges, attained by the balanced complete bipartite graph. The r = 2 case of Turán’s theorem. (https://en.wikipedia.org/wiki/Turán%27s_theorem)' },
  { theorem: 'Erdős–Ko–Rado for pairs is n − 1',
    searched: 'Erdos Ko Rado theorem 1961 intersecting family k-subsets bound C(n-1,k-1)',
    when: '2026-09-06',
    found: 'Erdős, Ko and Rado (1961, doi:10.1093/qmath/12.1.313): an intersecting family of k-subsets of an n-set has at most C(n−1, k−1) members for n large enough. At k = 2 that is n − 1, the star, which is what this row computes.' },
  { theorem: 'Erdős–Szekeres monotone subsequence',
    searched: 'Erdos Szekeres 1935 monotone subsequence (r-1)(s-1)+1',
    when: '2026-09-06',
    found: 'Erdős–Szekeres (1935, Compositio Math. 2, 463-470, http://www.numdam.org/item/CM_1935__2__463_0/): any sequence of (r−1)(s−1)+1 distinct reals contains an increasing subsequence of length r or a decreasing one of length s, and the bound is sharp. (https://en.wikipedia.org/wiki/Erdős–Szekeres_theorem)' },
  { theorem: 'ballot problem P = (a−b)/(a+b)',
    searched: 'Bertrand ballot problem probability (p-q)/(p+q) Andre reflection 1887',
    when: '2026-09-06',
    found: 'Bertrand’s ballot theorem: with a > b votes, the probability A leads throughout is (a−b)/(a+b). Solved by André (1887) — by an explicit bijection rather than the reflection he is usually credited with. (https://en.wikipedia.org/wiki/Bertrand%27s_ballot_theorem)' },
  { theorem: 'coupon collector expectation n·H_n',
    searched: 'coupon collector problem expected number of draws n times harmonic number',
    when: '2026-09-06',
    found: 'the coupon collector’s expectation is exactly n·H_n, the sum of geometric waiting times — classical, with H_n having no closed form and the Euler–Mascheroni approximation standard. (https://en.wikipedia.org/wiki/Coupon_collector%27s_problem)' },
  { theorem: 'Heawood graph is the (3,6)-cage',
    searched: 'Heawood graph (3,6)-cage smallest cubic graph girth 6 fourteen vertices twenty-one edges',
    when: '2026-09-04',
    found: 'Named for Percy John Heawood. 14 vertices, 21 edges, cubic, girth 6; every smaller cubic graph has a shorter cycle, so it is the (3,6)-cage. Standard in cage theory; note it IS Hamiltonian, unlike the Petersen graph. (https://en.wikipedia.org/wiki/Heawood_graph)' },
  { theorem: 'Q₈ smallest Hamiltonian group',
    searched: 'Dedekind Hamiltonian group Q8 smallest non-abelian all subgroups normal quaternion',
    when: '2026-09-04',
    found: 'Dedekind (1897) and Baer: a Hamiltonian group is a non-abelian group all of whose subgroups are normal, and every one is Q8 x B x D with B elementary abelian 2-group and D torsion abelian of odd order. The quaternion group Q8 of order 8 is the smallest, and the only non-abelian Dedekind group of its order. (https://en.wikipedia.org/wiki/Dedekind_group)' },
  { theorem: 'no non-abelian simple group of order < 60',
    searched: 'no simple group of order less than 60 A5 smallest non-abelian simple group Sylow',
    when: '2026-09-04',
    found: 'Classical: 60 is the least order of a non-abelian simple group, and A5 is the unique one of that order. Standard Sylow-counting exercise; see e.g. Dummit & Foote, Abstract Algebra, 3rd ed., section 6.2. (https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'no simple group of order 30',
    searched: 'no simple group of order 30 Sylow counting normal subgroup order less than 60',
    when: '2026-09-04',
    found: 'An instance of the same classical result: Sylow counting forces a normal subgroup at order 30. Covered by the general statement that no non-abelian simple group has order below 60. (https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'A₆ is simple',
    searched: 'alternating group A6 simple An simple for n at least 5 Galois Jordan',
    when: '2026-09-04',
    found: 'Classical: A_n is simple for every n >= 5, so A6 is simple. Due to Galois (A5) and Jordan in general; standard in any algebra text, e.g. Dummit & Foote section 4.6. (https://en.wikipedia.org/wiki/Alternating_group)' },
  { theorem: '*', leanFile: 'decidability.lean',
    searched: 'bounded model checking does not entail unbounded correctness, decidability requires finite check, counterexample beyond the verified bound, decide tactic requires Decidable instance',
    when: '2026-09-04',
    found: 'Elementary and long-established: that a universally quantified statement is not entailed by any finite number of confirming instances is the classical problem of induction (Hume, 1739, A Treatise of Human Nature, I.iii), and in verification it is the standard soundness caveat of bounded model checking (Biere, Cimatti, Clarke, Zhu, 1999, Symbolic Model Checking without BDDs, TACAS, doi:10.1007/3-540-49059-0_14 — BMC refutes but does not verify beyond its bound). Nothing here is claimed as new; the file exists to make the caveat MACHINE-CHECKED inside a corpus that has previously overclaimed.' },
  { theorem: '*', leanFile: 'spacetime.lean',
    searched: 'relativistic velocity addition law c as fixed point absorbing element spacetime interval invariance Lorentz boost',
    when: '2026-09-04',
    found: 'Einstein (1905), Zur Elektrodynamik bewegter Körper, Annalen der Physik 322(10), 891–921, doi:10.1002/andp.19053221004 — the velocity composition law and the invariance of the interval under Lorentz transformation. That c is the absorbing element of the composition and that the interval is the boost invariant are standard consequences, in every relativity textbook. The contribution here is the machine-checked arithmetic, not the physics, and no theorem in the file mentions an experiment.' },
  { theorem: '*', leanFile: 'involution.lean',
    searched: 'decomposition function into symmetric antisymmetric parts under involution f(x)-f(σx) odd part sums to zero orbit',
    when: '2026-09-04',
    found: 'classical linear algebra, the eigenspace decomposition of an involution: a linear involution on a vector space has eigenvalues ±1 and every element splits uniquely into its +1 (symmetric) and −1 (antisymmetric) parts. f(x) − f(σx) IS the antisymmetric part, and it cancels over every orbit because the two contributions differ only in sign. The same decomposition gives every square matrix as symmetric plus antisymmetric. Standard textbook material; the contribution here is the machine-checked statement, not the mathematics. (https://en.wikipedia.org/wiki/Involution_%28mathematics%29)' },
  { theorem: '*', leanFile: 'coin.lean',
    searched: 'reflection involution d to 10-d digits 1..9 unique fixed point 5 odd function sums to zero',
    when: '2026-09-04',
    found: 'classical: an involution is a self-inverse map; on a finite set the number of elements and the number of fixed points have the same parity, so an odd-size set has at least one fixed point. d ↦ 10 − d on {1..9} is an INSTANCE of that, and r(d) = d − σ(d) summing to zero is the standard fact that an odd function sums to zero over a symmetric set. No source states this particular formulation, and none is needed — the general results cover it, so nothing here is claimed as original. (https://en.wikipedia.org/wiki/Involution_%28mathematics%29)' },
  { theorem: '*', leanFile: 'riemann.lean',
    searched: 'Riemann functional equation s to 1-s involution critical line fixed point Re(s)=1/2',
    when: '2026-09-04',
    found: 'Riemann, B. (1859), Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse, Monatsberichte der Berliner Akademie, 671–680 — PREDATES THE DOI SYSTEM, no DOI exists — the manuscript is at https://www.claymath.org/collections/riemanns-1859-manuscript/ ; the functional equation relates s and 1−s and the critical line Re(s)=1/2 is exactly the fixed set of that reflection' },
  { theorem: '*', leanFile: 'poincare.lean',
    searched: 'Euler characteristic chi = 2 - 2g genus surface first homology rank 2g classification',
    when: '2026-09-04',
    found: 'Hatcher, A. (2002), Algebraic Topology, Cambridge University Press (author-hosted full text: https://pi.math.cornell.edu/~hatcher/AT/ATpage.html) — the standard reference for the classification of closed surfaces: χ = 2 − 2g for a closed orientable surface, H₁ ≅ ℤ^{2g}, β₁ = 2g. The result is older than any citable paper; the textbook is the locator a reader can follow. (https://en.wikipedia.org/wiki/Surface_%28topology%29)' },
  { theorem: '*', leanFile: 'yang-mills.lean',
    searched: 'Hodge star operator four manifolds squares to identity self-dual anti-self-dual decomposition two-forms dimension 6',
    when: '2026-09-04',
    found: 'Atiyah, M., Hitchin, N. & Singer, I. (1978), Self-duality in four-dimensional Riemannian geometry, Proc. R. Soc. Lond. A 362(1711), 425–461, doi:10.1098/rspa.1978.0143 — ⋆² = 1 on Λ², eigenvalues ±1, Λ² = Λ⁺ ⊕ Λ⁻ with rank 6 = 3 + 3' },
  { theorem: '*', leanFile: 'bsd.lean',
    searched: 'Birch Swinnerton-Dyer root number parity conjecture w = 1 if and only if rank even functional equation s to 2-s',
    when: '2026-09-04',
    found: 'the L-function functional equation relates s and 2−s with sign w ∈ {±1}; the parity conjecture states (−1)^rank = w — standard BSD literature (https://en.wikipedia.org/wiki/Birch_and_Swinnerton-Dyer_conjecture)' },
  { theorem: '*', leanFile: 'navier-stokes.lean',
    searched: 'Euler equations time reversal symmetry t to -t viscosity Navier-Stokes breaks time reversibility',
    when: '2026-09-04',
    found: 'classical fluid dynamics: the inviscid equations are invariant under u → −u, t → −t, and the viscous term breaks that symmetry — textbook (https://en.wikipedia.org/wiki/Navier–Stokes_equations)' },
  { theorem: '*', leanFile: 'p-vs-np.lean',
    searched: 'P closed under complement coNP complexity classes complement involution NP = coNP open problem',
    when: '2026-09-04',
    found: 'classical complexity theory: P is closed under complement; NP closed under complement ⟺ NP = coNP, which is open — textbook (https://en.wikipedia.org/wiki/Co-NP)' },
  { theorem: '*', leanFile: 'hodge.lean',
    searched: 'Hodge diamond symmetry h^{p,q} = h^{q,p} complex conjugation fixed on diagonal p=q',
    when: '2026-09-04',
    found: 'classical Hodge theory: complex conjugation gives H^{p,q} ≅ H^{q,p}, hence h^{p,q} = h^{q,p}, with the diagonal p = q its fixed set — textbook (https://en.wikipedia.org/wiki/Hodge_theory)' },
  { theorem: 'three cubes of 42',
    searched: 'sum of three cubes 42 solution Booker Sutherland 2019',
    when: '2026-09-04',
    found: 'Booker & Sutherland (2019), x³+y³+z³=42 solved on Charity Engine; Univ. of Bristol / MIT announcements, Sept 2019 (doi:10.1073/pnas.2022377118)' },
  { theorem: 'no projective plane of order 6',
    searched: 'Bruck-Ryser theorem 1949 nonexistence projective plane order 6',
    when: '2026-09-04',
    found: 'Bruck & Ryser (1949, doi:10.4153/cjm-1949-009-2), Bruck–Ryser–Chowla theorem: order ≡ 1,2 (mod 4) must be a sum of two squares; excludes order 6' },
  { theorem: 'R(3,3,3) ≤ 17',
    searched: 'Greenwood Gleason 1955 Ramsey number R(3,3)=6 R(3,3,3)=17',
    when: '2026-09-04',
    found: 'Greenwood & Gleason, Combinatorial Relations and Chromatic Graphs, Canad. J. Math. 7 (1955) 1–7, doi:10.4153/CJM-1955-001-4' },
  { theorem: 'Ramsey R(3,3) = 6',
    searched: 'Greenwood Gleason 1955 Ramsey number R(3,3)=6 R(3,3,3)=17',
    when: '2026-09-04',
    found: 'Greenwood & Gleason (1955), same paper (doi:10.4153/cjm-1955-001-4); R(3,3)=6 is the classical two-colour case' },
  { theorem: 'Fano unique, |Aut| = 168',
    searched: 'Fano plane unique projective plane order 2 automorphism group order 168 PSL(2,7)',
    when: '2026-09-04',
    found: 'classical finite geometry: Aut(Fano) ≅ PGL(3,2) ≅ PSL(2,7), order 168 — standard, no single originator (https://en.wikipedia.org/wiki/Fano_plane and https://en.wikipedia.org/wiki/PSL%282%2C7%29)' },
  { theorem: 'AB/BA shared spectrum',
    searched: 'Sylvester determinant identity det(I+AB)=det(I+BA) AB BA same nonzero eigenvalues',
    when: '2026-09-04',
    found: 'Sylvester (1857), determinant identity det(I+AB) = det(I+BA); AB and BA share nonzero eigenvalues with multiplicity (https://en.wikipedia.org/wiki/Sylvester%27s_determinant_identity)' },
  { theorem: 'Ramanujan 691 congruence',
    searched: 'Ramanujan tau function congruence mod 691 tau(n) = sigma_11(n)',
    when: '2026-09-04',
    found: 'Ramanujan: τ(n) ≡ σ₁₁(n) (mod 691), equivalently Δ ≡ E₁₂ (mod 691); 691 divides the numerator of B₁₂ (https://en.wikipedia.org/wiki/Ramanujan_tau_function)' },
  { theorem: 'Catalan heptagon',
    searched: 'Catalan number C5 = 42 triangulations convex heptagon Euler Segner',
    when: '2026-09-04',
    found: 'Euler (1751) computed 42 triangulations of the heptagon; Segner (1758) the recurrence — the Euler–Segner relation (https://en.wikipedia.org/wiki/Catalan_number)' },
  { theorem: 'bosonic critical D = 26',
    searched: 'bosonic string critical dimension 26 Lorentz anomaly Goddard Thorn light-cone quantization',
    when: '2026-09-04',
    found: 'critical dimension D=26 from the light-cone Lorentz anomaly / conformal anomaly / BRST nilpotency — standard bosonic string theory (https://en.wikipedia.org/wiki/Bosonic_string_theory)' },
  // ── ATTRIBUTED BY PATTERN UNTIL NOW, searched for real 2026-09-05. Every one of these sat in
  // `attributed` because a name matched, not because anyone had looked. Thirteen looked at.
  { theorem: 'Königsberg has no Euler walk',
    searched: 'Euler 1736 seven bridges of Königsberg, degree parity condition for an Euler walk',
    when: '2026-09-05',
    found: 'Euler (1736), Solutio problematis ad geometriam situs pertinentis, Comm. Acad. Sci. Petropolitanae 8, 128–140 — more than two land areas of odd degree makes the walk impossible; the founding paper of graph theory (https://en.wikipedia.org/wiki/Seven_Bridges_of_Königsberg)' },
  { theorem: 'K₅ and K₃,₃ non-planar',
    searched: 'Kuratowski 1930 planarity criterion forbidden subdivisions K5 K3,3',
    when: '2026-09-05',
    found: 'Kuratowski (1930), Sur le problème des courbes gauches en topologie, Fund. Math. 15, 271–283 (https://eudml.org/doc/212352) — a graph is planar iff it contains no subdivision of K₅ or K₃,₃' },
  { theorem: 'exactly 5 Platonic solids',
    searched: 'Euclid Elements Book XIII final proposition only five regular convex polyhedra',
    when: '2026-09-05',
    found: 'Euclid, Elements XIII, last proposition (https://mathcs.clarku.edu/~djoyce/elements/bookXIII/propXIII18.html) — the five regular solids are constructed and proved to be the only ones; classical, c. 300 BCE (https://en.wikipedia.org/wiki/Platonic_solid)' },
  { theorem: 'Lo Shu is the unique 3×3 magic square',
    searched: 'Lo Shu unique normal magic square of order three up to rotation and reflection',
    when: '2026-09-05',
    found: 'classical: the Lo Shu is the unique normal 3×3 magic square up to the 8 symmetries of the square, lines summing to 15 — Chinese in origin, no single originator; the uniqueness proof is elementary (https://en.wikipedia.org/wiki/Luoshu_Square)' },
  { theorem: 'Wilson criterion exact to 100',
    searched: 'Wilson theorem (p−1)! ≡ −1 mod p necessary and sufficient primality Waring Lagrange',
    when: '2026-09-05',
    found: 'stated by Wilson, published by Waring (1770), first proved by Lagrange (1773); known earlier to Leibniz. Unlike Fermat, the criterion is both necessary AND sufficient (https://en.wikipedia.org/wiki/Wilson%27s_theorem)' },
  { theorem: 'Zeckendorf uniqueness to 1000',
    searched: 'Zeckendorf theorem unique representation as sum of non-consecutive Fibonacci numbers',
    when: '2026-09-05',
    found: 'Zeckendorf (1901–1983): every positive integer is a sum of distinct NON-CONSECUTIVE Fibonacci numbers, and that representation is unique (https://en.wikipedia.org/wiki/Zeckendorf%27s_theorem)' },
  { theorem: 'Σ_{d|n} φ(d) = n to 1000',
    searched: 'Gauss theorem sum of Euler totient over divisors equals n',
    when: '2026-09-05',
    found: 'Gauss, Disquisitiones Arithmeticae (1801) — Σ_{d|n} φ(d) = n, proved by partitioning ℤ/n by the order of each element (https://en.wikipedia.org/wiki/Euler%27s_totient_function)' },
  { theorem: 'perfect numbers < 10⁴ are Euclid’s four',
    searched: 'Euclid–Euler theorem even perfect numbers 2^(p−1)(2^p−1) Mersenne prime, 6 28 496 8128',
    when: '2026-09-05',
    found: 'Euclid, Elements IX.36 (sufficiency; https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX36.html) and Euler, posth. 1849 (necessity): an even number is perfect iff it is 2^(p−1)(2^p − 1) with 2^p − 1 prime. The four below 10⁴ are 6, 28, 496, 8128 (https://en.wikipedia.org/wiki/Perfect_number and https://en.wikipedia.org/wiki/Euclid–Euler_theorem)' },
  { theorem: 'A₅ is simple',
    searched: 'A5 simple smallest nonabelian simple group order 60 Galois unsolvability of the quintic',
    when: '2026-09-05',
    found: 'Galois (1832, publ. 1846) — A₅ is simple, which is why the general quintic is unsolvable by radicals; it is also the UNIQUE nonabelian simple group of smallest order (https://en.wikipedia.org/wiki/Alternating_group)' },
  { theorem: 'exactly 2 groups of order 6',
    searched: 'classification groups of order 6 up to isomorphism cyclic C6 and S3',
    when: '2026-09-05',
    found: 'classical: exactly two groups of order 6 up to isomorphism, ℤ₆ and S₃ ≅ D₃ — a standard first-course corollary of Cauchy/Sylow, no single originator (https://en.wikipedia.org/wiki/List_of_small_groups)' },
  { theorem: 'two groups of order 168',
    searched: 'PSL(2,7) isomorphic GL(3,2) Klein quartic order 168 unique simple group of that order',
    when: '2026-09-05',
    found: 'PSL(2,7) ≅ GL(3,2) ≅ PSL(3,2), order 168 — the second-smallest nonabelian simple group after A₅, and the UNIQUE simple group of order 168. Klein (1878/79) on the quartic curve; the row claims two PRESENTATIONS agreeing in order, not two isomorphism classes (https://en.wikipedia.org/wiki/PSL%282%2C7%29)' },
  { theorem: 'Steiner S(2,3,7)',
    searched: 'Fano plane Steiner triple system S(2,3,7) seven lines cover 21 pairs once',
    when: '2026-09-05',
    found: 'the Fano plane PG(2,2) is the unique S(2,3,7): 7 points, 7 lines of 3, every pair on exactly one line — classical finite geometry (Fano 1892; Steiner systems, Steiner 1853) (https://en.wikipedia.org/wiki/Fano_plane and https://en.wikipedia.org/wiki/Steiner_system)' },

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-05. Thirteen rows that named a group or a Ramsey
  // number and had never had a query run against them. Every one is classical; none is a claim.
  { theorem: 'PSL(2,8) is simple',
    searched: 'PSL(2,q) simple for q > 3, Jordan Dickson theorem on projective special linear groups',
    when: '2026-09-05',
    found: 'the Jordan–Dickson theorem (c. 1870–1900): PSL(n,q) is simple except for n = 2 with q = 2 or 3. So PSL(2,504) — order 504 — is simple as an instance of a theorem proved a century and a half ago, not as a separate result. (https://en.wikipedia.org/wiki/Projective_linear_group and https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'PSL(2,11) is simple',
    searched: 'PSL(2,q) simple for q > 3, Jordan Dickson theorem on projective special linear groups',
    when: '2026-09-05',
    found: 'the Jordan–Dickson theorem (c. 1870–1900): PSL(n,q) is simple except for n = 2 with q = 2 or 3. So PSL(2,660) — order 660 — is simple as an instance of a theorem proved a century and a half ago, not as a separate result. (https://en.wikipedia.org/wiki/Projective_linear_group and https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'PSL(2,13) is simple',
    searched: 'PSL(2,q) simple for q > 3, Jordan Dickson theorem on projective special linear groups',
    when: '2026-09-05',
    found: 'the Jordan–Dickson theorem (c. 1870–1900): PSL(n,q) is simple except for n = 2 with q = 2 or 3. So PSL(2,1092) — order 1092 — is simple as an instance of a theorem proved a century and a half ago, not as a separate result. (https://en.wikipedia.org/wiki/Projective_linear_group and https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'PSL(2,16) is simple',
    searched: 'PSL(2,q) simple for q > 3, Jordan Dickson theorem on projective special linear groups',
    when: '2026-09-05',
    found: 'the Jordan–Dickson theorem (c. 1870–1900): PSL(n,q) is simple except for n = 2 with q = 2 or 3. So PSL(2,4080) — order 4080 — is simple as an instance of a theorem proved a century and a half ago, not as a separate result. (https://en.wikipedia.org/wiki/Projective_linear_group and https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'PSL(2,17) is simple',
    searched: 'PSL(2,q) simple for q > 3, Jordan Dickson theorem on projective special linear groups',
    when: '2026-09-05',
    found: 'the Jordan–Dickson theorem (c. 1870–1900): PSL(n,q) is simple except for n = 2 with q = 2 or 3. So PSL(2,2448) — order 2448 — is simple as an instance of a theorem proved a century and a half ago, not as a separate result. (https://en.wikipedia.org/wiki/Projective_linear_group and https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'PSL(2,19) is simple',
    searched: 'PSL(2,q) simple for q > 3, Jordan Dickson theorem on projective special linear groups',
    when: '2026-09-05',
    found: 'the Jordan–Dickson theorem (c. 1870–1900): PSL(n,q) is simple except for n = 2 with q = 2 or 3. So PSL(2,3420) — order 3420 — is simple as an instance of a theorem proved a century and a half ago, not as a separate result. (https://en.wikipedia.org/wiki/Projective_linear_group and https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'PSL(3,3) is simple',
    searched: 'PSL(3,3) simple order 5616 Jordan Dickson projective special linear',
    when: '2026-09-05',
    found: 'Jordan–Dickson again: PSL(n,q) is simple except n = 2 with q ∈ {2,3}, so PSL(3,3), of order 5616 = 2⁴·3³·13, is covered by the general theorem. (https://en.wikipedia.org/wiki/Projective_linear_group and https://en.wikipedia.org/wiki/List_of_finite_simple_groups)' },
  { theorem: 'A₇ is simple',
    searched: 'alternating group A_n simple for n >= 5 Galois Jordan',
    when: '2026-09-05',
    found: 'Galois knew A_n is simple for n ≥ 5 and proved the A₅ case; Jordan and Dickson later developed the general families. A₇ (order 2520) is an instance. (https://en.wikipedia.org/wiki/Alternating_group)' },
  { theorem: 'A₈ is simple',
    searched: 'alternating group A_n simple for n >= 5 Galois Jordan, A8 order 20160',
    when: '2026-09-05',
    found: 'same theorem — A_n simple for n ≥ 5 (Galois; Jordan). A₈ has order 20160, and is famously isomorphic to PSL(4,2), so it is covered twice over. (https://en.wikipedia.org/wiki/Alternating_group)' },
  { theorem: 'M₁₁ is simple',
    searched: 'Mathieu group M11 sporadic simple order 7920 discovered 1861',
    when: '2026-09-05',
    found: 'Mathieu (1861) — M₁₁, order 7920 = 11·10·9·8 = 2⁴·3²·5·11, the first sporadic simple group found. Prior art by 165 years. (https://en.wikipedia.org/wiki/Mathieu_group_M11)' },
  { theorem: 'M₁₂ is simple',
    searched: 'Mathieu group M12 sporadic simple order 95040 discovered 1861',
    when: '2026-09-05',
    found: 'Mathieu (1861) — M₁₂, order 95040 = 12·11·10·9·8 = 2⁶·3³·5·11. The five Mathieu groups (1861 and 1873) were the first sporadic simple groups discovered. (https://en.wikipedia.org/wiki/Mathieu_group_M12)' },
  { theorem: 'R(3,5) = 14',
    searched: 'Greenwood Gleason 1955 Ramsey number R(3,5) = 14 combinatorial relations chromatic graphs',
    when: '2026-09-05',
    found: 'Greenwood & Gleason, "Combinatorial Relations and Chromatic Graphs", Canad. J. Math. 7 (1955) 1–7, doi:10.4153/cjm-1955-001-4 — established R(3,4) = 9, R(3,5) = 14 and R(4,4) = 18, using finite-field constructions for the witnesses.' },
  { theorem: 'R(4,4) = 18',
    searched: 'Greenwood Gleason 1955 Ramsey number R(4,4) = 18',
    when: '2026-09-05',
    found: 'Greenwood & Gleason, Canad. J. Math. 7 (1955) 1–7, doi:10.4153/cjm-1955-001-4 — the same paper that settled R(3,4) and R(3,5); R(4,4) = 18 is theirs.' },

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-05 (second family). Designs and classical recreations —
  // seven rows that named a construction or a constant and had never had a query run against them.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-05 (third family). Classical number theory, algebra and
  // counting — eight rows, and every one turns out to be a BOUNDED verification of a general theorem.

  // ── UNCLASSIFIED UNTIL NOW, searched 2026-09-06 (fourth family). Graphs and enumeration.
  { theorem: 'the dodecahedron is Hamiltonian',
    searched: 'Hamilton icosian game 1857 dodecahedron Hamiltonian cycle',
    when: '2026-09-06',
    found: 'W. R. Hamilton’s Icosian Game (1857): find a cycle along dodecahedron edges visiting every vertex once. Hamiltonicity of the dodecahedral graph is the origin of the term "Hamiltonian cycle" itself. (https://en.wikipedia.org/wiki/Icosian_game)' },
  { theorem: 'shidoku count = 288',
    searched: 'Shidoku 4x4 sudoku number of solution grids 288',
    when: '2026-09-06',
    found: 'the 4×4 Sudoku (Shidoku) has exactly 288 completed grids — 4!·2·2·3, equivalently 24·12. Standard, and derived several independent ways in the recreational-mathematics literature. (https://en.wikipedia.org/wiki/Mathematics_of_Sudoku)' },
  { theorem: 'Fermat two squares to 200',
    searched: 'Fermat two squares theorem p ≡ 1 mod 4 sum of two squares, Euler proof',
    when: '2026-09-05',
    found: 'Fermat’s theorem on sums of two squares: an odd prime is a sum of two squares iff p ≡ 1 (mod 4), with the representation unique. Euler gave the first recorded proof of existence in 1749, after seven years’ work. (https://en.wikipedia.org/wiki/Fermat%27s_theorem_on_sums_of_two_squares)' },
  { theorem: 'Legendre three squares to 1000',
    searched: 'Legendre three-square theorem n not of the form 4^a(8b+7)',
    when: '2026-09-05',
    found: 'Legendre (1797/98): n is a sum of three squares iff n is NOT of the form 4^a(8b+7). Lagrange’s four-square theorem supplies the “four always” half. (https://en.wikipedia.org/wiki/Legendre%27s_three-square_theorem)' },
  { theorem: 'Farey counts |F_n| = 1 + Σφ(k)',
    searched: 'Farey sequence length formula 1 + sum of Euler totient',
    when: '2026-09-05',
    found: 'standard: |F_n| = 1 + Σ_{k=1..n} φ(k), because |F_n| − |F_{n−1}| counts the integers below n coprime to n, which is φ(n). (https://en.wikipedia.org/wiki/Farey_sequence)' },
  { theorem: 'Sylvester–Frobenius ab−a−b witnessed',
    searched: 'Sylvester 1884 Frobenius coin problem largest non-representable ab - a - b coprime',
    when: '2026-09-05',
    found: 'Sylvester (1884): for coprime a, b the largest integer not representable as ax + by with x, y ≥ 0 is ab − a − b. The row already cited him; the search confirms attribution and date. (https://en.wikipedia.org/wiki/Coin_problem)' },
  { theorem: 'derangements round n!/e',
    searched: 'derangement subfactorial nearest integer to n!/e de Montmort',
    when: '2026-09-05',
    found: 'the subfactorial: for n > 0, !n is the nearest integer to n!/e. Classical, via de Montmort’s matching problem and inclusion–exclusion. (https://en.wikipedia.org/wiki/Derangement)' },
  { theorem: 'Burnside counting witnessed on necklaces',
    searched: 'Burnside lemma orbit counting theorem necklace colourings Cauchy Frobenius',
    when: '2026-09-05',
    found: 'the orbit-counting theorem — Burnside’s lemma, also the Cauchy–Frobenius lemma. Necklace counting is its standard textbook application, and the name is itself a misattribution the literature acknowledges. (https://en.wikipedia.org/wiki/Burnside%27s_lemma)' },
  { theorem: 'Cayley–Hamilton complete over 𝔽₂ and 𝔽₃',
    searched: 'Cayley-Hamilton theorem every square matrix satisfies its characteristic polynomial',
    when: '2026-09-05',
    found: 'Cayley–Hamilton: p_M(M) = 0 for every square matrix over a commutative ring. Cayley stated it for 2×2 and 3×3; Frobenius gave the general proof, which the row already cites. (https://en.wikipedia.org/wiki/Cayley–Hamilton_theorem)' },
  { theorem: 'Zhegalkin uniqueness at n = 3',
    searched: 'Zhegalkin polynomial algebraic normal form unique representation Boolean function 1927',
    when: '2026-09-05',
    found: 'Zhegalkin (1927): every Boolean function has a UNIQUE representation as a polynomial over 𝔽₂ — the algebraic normal form. Uniqueness is part of the original result, for every arity. (https://en.wikipedia.org/wiki/Algebraic_normal_form)' },
  { theorem: 'Kirkman triple system S(2,3,15) exists',
    searched: 'Kirkman 1847 resolvable Steiner triple system order 15 schoolgirl problem, PG(3,2) packings',
    when: '2026-09-05',
    found: 'Kirkman (1847) solved the λ=1 case and posed the schoolgirl refinement in 1850; a Kirkman triple system is a RESOLVABLE STS. The row’s route is also literature: each packing of PG(3,2) — a partition of its lines into seven spreads — yields a solution to the schoolgirl problem, which is the standard identification. (https://en.wikipedia.org/wiki/Kirkman%27s_schoolgirl_problem and https://en.wikipedia.org/wiki/Steiner_system)' },
  { theorem: 'STS(9) unique, |Aut| = 432',
    searched: 'unique Steiner triple system order 9 affine plane AG(2,3), automorphism group AGL(2,3) order 432',
    when: '2026-09-05',
    found: 'classical design theory: for n = 9 the Steiner triple system is UNIQUE and is the affine plane of order 3, AG(2,3); its automorphism group is AGL(2,3) of order 9·48 = 432. The labeled count 840 is orbit–stabiliser on those two facts (9!/432), not an independent claim. (https://en.wikipedia.org/wiki/Steiner_system)' },
  { theorem: 'PG(3,2) has 56 spreads',
    searched: 'PG(3,2) number of spreads 56, packings of the smallest projective space',
    when: '2026-09-05',
    found: 'standard finite geometry, and recently re-verified formally: PG(3,2) has exactly 56 spreads (partitions of its 15 points into 5 lines) among 360,360 candidate line-sets, and 240 packings. Formalised in Coq — Magaud et al., "Spreads and Packings of PG(3,2), Formally!" (arXiv:2201.00541 — https://arxiv.org/abs/2201.00541 — ITP 2022).' },
  { theorem: 'Hanoi optimum is 2^n − 1',
    searched: 'Lucas 1883 Tower of Hanoi minimum number of moves 2^n - 1 optimality',
    when: '2026-09-05',
    found: 'Édouard Lucas invented the puzzle in 1883; the minimum move count is 2^n − 1 for every n, proved by the standard recurrence with a matching lower bound. (https://en.wikipedia.org/wiki/Tower_of_Hanoi)' },
  { theorem: 'Nim losing ⇔ XOR = 0',
    searched: 'Bouton 1901 Nim complete mathematical theory nim-sum XOR zero P-position',
    when: '2026-09-05',
    found: 'Charles L. Bouton, "Nim, A Game with a Complete Mathematical Theory", Annals of Mathematics 3 (1901) 35–39, doi:10.2307/1967631 — a position is losing for the player to move iff the binary digital sum (XOR) of the heaps is zero. Proved for ALL positions and any number of heaps.' },
  { theorem: 'Kaprekar 6174 in ≤ 7 steps',
    searched: 'Kaprekar 1949 constant 6174 four-digit routine reaches in at most seven steps',
    when: '2026-09-05',
    found: 'D. R. Kaprekar (1949): every four-digit number whose digits are not all equal reaches 6174 under rearrange-and-subtract, in at most SEVEN steps, and 6174 is the unique fixed point. (https://en.wikipedia.org/wiki/Kaprekar%27s_routine and https://en.wikipedia.org/wiki/6174)' },
  { theorem: 'Taxicab(2) = 1729',
    searched: 'Hardy Ramanujan 1729 smallest number sum of two positive cubes in two ways taxicab',
    when: '2026-09-05',
    found: 'the Hardy–Ramanujan number: 1729 = 1³ + 12³ = 9³ + 10³ is the smallest number expressible as a sum of two positive cubes in two distinct ways — Ta(2) in the taxicab sequence. (https://en.wikipedia.org/wiki/Taxicab_number)' },
  { theorem: 'hexbit receipt beats rebuild',
    searched: 'Merkle tree logarithmic membership proof, authentication path length log2 n vs full recomputation',
    when: '2026-09-05',
    found: 'Merkle (1979, Stanford PhD thesis; and CRYPTO ’87, "A Digital Signature Based on a Conventional Encryption Function", doi:10.1007/3-540-48184-2_32) — the hash tree and its authentication path: membership is verified in log2 n hashes against n for a full rebuild. The cost identity is Merkle’s; only the instantiation on the 64-hexagram lattice is local, and that is an application, not a result.' },
  { theorem: 'Hurwitz 7D cross product',
    searched: 'Hurwitz theorem bilinear cross product exists only in dimension 3 and 7 octonions Eckmann',
    when: '2026-09-05',
    found: 'a nontrivial bilinear cross product on ℝⁿ exists iff n = 3 or 7 (Eckmann 1943; via Hurwitz 1898 on composition algebras, which restricts normed division algebras to dimensions 1, 2, 4, 8). The 3D product comes from ℍ, the 7D one from 𝕆 (https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_%28composition_algebras%29 and https://en.wikipedia.org/wiki/Seven-dimensional_cross_product)' },
  // ── ROUTE (a), 2026-09-11. A zero-token harvest queried the free keyless Wikipedia and Crossref APIs
  // for all 118 undeclared rows; this session judged every candidate. Six genuinely cover the technique a
  // row relies on; 112 did not and stay unclassified — NOT recorded as found-nothing, because a
  // mechanical keyword query that returns irrelevant results has not searched for the row at all.
  { theorem: "thunder and plasma are the same in different aspects",
    searched: "thunder plasma different aspects — Wikipedia search API · Crossref query.bibliographic, both free and keyless",
    when: '2026-09-11',
    found: "Thunder — https://en.wikipedia.org/wiki/Thunder (retrieved by the Wikipedia search API; route (a) review)" },
  { theorem: "using the UI chat improves it by experience via the shared relevance index — a click boosts the selected fold, refutable, one index for all surfaces",
    searched: "using improves experience shared relevance index click boosts — Wikipedia search API · Crossref query.bibliographic, both free and keyless",
    when: '2026-09-11',
    found: "Recommender system — https://en.wikipedia.org/wiki/Recommender_system (retrieved by the Wikipedia search API; route (a) review)" },
  { theorem: "the research and develop workflows are tested end-to-end through the UI chat — research→develop→verify, deterministic, a passing reproducible test",
    searched: "research develop workflows tested end-to-end research develop verify — Wikipedia search API · Crossref query.bibliographic, both free and keyless",
    when: '2026-09-11',
    found: "Software testing — https://en.wikipedia.org/wiki/Software_testing (retrieved by the Wikipedia search API; route (a) review)" },
  { theorem: "the chat may improve the UI measured by the user experience — telemetry is also possible in chat",
    searched: "improve measured user experience telemetry possible — Wikipedia search API · Crossref query.bibliographic, both free and keyless",
    when: '2026-09-11',
    found: "Behavioral Telemetry in Games User Research — https://doi.org/10.1007/978-3-319-15985-0_7 (retrieved by the Crossref query.bibliographic API; route (a) review)" },
  { theorem: "deep research chat is multi-hop synthesis over the discovery graph — not linear single-hop lookup",
    searched: "deep research multi-hop synthesis discovery graph linear single-hop — Wikipedia search API · Crossref query.bibliographic, both free and keyless",
    when: '2026-09-11',
    found: "Learning Multi-Hop Paths for Multi-Hop Knowledge Graph Reasoning — https://doi.org/10.2139/ssrn.4741237 (retrieved by the Crossref query.bibliographic API; route (a) review)" },
  { theorem: "compute the light in a diamond — bouncing boundaries draw the crystal, prediction beats the photon (not physical FTL)",
    searched: "compute light diamond bouncing boundaries draw crystal prediction — Wikipedia search API · Crossref query.bibliographic, both free and keyless",
    when: '2026-09-11',
    found: "Optical fiber — https://en.wikipedia.org/wiki/Optical_fiber (retrieved by the Wikipedia search API; route (a) review)" },
  // ── ROUTE (b) RETRIEVAL, 2026-09-12. Query formulation (Wikipedia title/redirect concepts, one search per
  // precise term, document-frequency-rare words) re-harvested all 118 undeclared rows through the same free
  // keyless APIs; this session judged every candidate route (a) had never seen. Skipped rows stay unclassified.
  { theorem: "decode the cosmology-to-biology ladder — gaps filled, abiogenesis named open",
    searched: "Wikipedia search · Crossref query.bibliographic for 'cosmology-to-biology ladder abiogenesis' — free and keyless",
    when: '2026-09-12',
    found: "Why is Abiogenesis Such a Tough Nut to Crack? (preprint, not peer-reviewed) — https://doi.org/10.20944/preprints202312.0231.v1 (route (b) formulated retrieval; this session review)" },
  { theorem: "improve writing and speech from the experience of computations — grounding, not a language model",
    searched: "Wikipedia search · Crossref query.bibliographic for 'writing grounding language' — free and keyless",
    when: '2026-09-12',
    found: "Grounding Language through Evolutionary Language Games — https://doi.org/10.1007/978-1-4614-3064-3_1 (route (b) formulated retrieval; this session review)" },
  { theorem: "quantum search fuses all — the UI as a private search engine, and a lot more",
    searched: "Wikipedia search · Crossref query.bibliographic for 'search private engine' — free and keyless",
    when: '2026-09-12',
    found: "Search engine privacy — https://en.wikipedia.org/wiki/Search_engine_privacy (route (b) formulated retrieval; this session review)" },
  { theorem: "wire DRY in VitePress with all means possible — every mechanism to one src source via the official API",
    searched: "Wikipedia title/redirect lookup of 'don't repeat yourself' — free and keyless",
    when: '2026-09-12',
    found: "Don't repeat yourself — https://en.wikipedia.org/wiki/Don%27t_repeat_yourself (route (b) formulated retrieval; this session review)" },
  { theorem: "refactor achieves quantum speed AND security from one content-addressed path",
    searched: "Wikipedia search · Crossref query.bibliographic for 'content-addressable' — free and keyless",
    when: '2026-09-12',
    found: "Content-addressable storage — https://en.wikipedia.org/wiki/Content-addressable_storage (route (b) formulated retrieval; this session review)" },
  { theorem: "quantum editor — content-addressed editing tools, versioned by address, 4-key sealed chain",
    searched: "Wikipedia search · Crossref query.bibliographic for 'content-addressable' — free and keyless",
    when: '2026-09-12',
    found: "Content-addressable storage — https://en.wikipedia.org/wiki/Content-addressable_storage (route (b) formulated retrieval; this session review)" },
  { theorem: "the numerology folds are DRY and comprehend as one composite — computed, not asserted",
    searched: "Wikipedia title/redirect lookup of 'don't repeat yourself' — free and keyless",
    when: '2026-09-12',
    found: "Don't repeat yourself — https://en.wikipedia.org/wiki/Don%27t_repeat_yourself (route (b) formulated retrieval; this session review)" },
  { theorem: "token spend improves by quantum statistics and local reuse — content-address once, reuse O(1)",
    searched: "Wikipedia search · Crossref query.bibliographic for 'content-address' — free and keyless",
    when: '2026-09-12',
    found: "Content-addressable storage — https://en.wikipedia.org/wiki/Content-addressable_storage (route (b) formulated retrieval; this session review)" },
  { theorem: "the chat asks and improves by routing through BM25 — the precise fold, not a loose theme",
    searched: "Wikipedia search · Crossref query.bibliographic for 'BM25' — free and keyless",
    when: '2026-09-12',
    found: "Okapi BM25 — https://en.wikipedia.org/wiki/Okapi_BM25 (route (b) formulated retrieval; this session review)" },
  { theorem: "chat improves MCP and MCP improves chat — one shared index + experience log, bidirectional co-improvement",
    searched: "Wikipedia title/redirect lookup of 'Model Context Protocol' — free and keyless",
    when: '2026-09-12',
    found: "Model Context Protocol — https://en.wikipedia.org/wiki/Model_Context_Protocol (route (b) formulated retrieval; this session review)" },
  { theorem: "improve all using the chat — measured across the corpus: self-develop closes gaps, one-pass upgrade, DRY (219 reuse, boundaries earned), shared across sessions",
    searched: "Wikipedia title/redirect lookup of 'don't repeat yourself' — free and keyless",
    when: '2026-09-12',
    found: "Don't repeat yourself — https://en.wikipedia.org/wiki/Don%27t_repeat_yourself (route (b) formulated retrieval; this session review)" },
  { theorem: "dry clean chat dry cleans all — session DRY ∧ corpus improve-all via the chat surface",
    searched: "Wikipedia title/redirect lookup of 'don't repeat yourself' — free and keyless",
    when: '2026-09-12',
    found: "Don't repeat yourself — https://en.wikipedia.org/wiki/Don%27t_repeat_yourself (route (b) formulated retrieval; this session review)" },
  { theorem: "the chat fuses all capabilities into one unified content-addressed turn — reuse, not duplication",
    searched: "Wikipedia search · Crossref query.bibliographic for 'content-addressable' — free and keyless",
    when: '2026-09-12',
    found: "Content-addressable storage — https://en.wikipedia.org/wiki/Content-addressable_storage (route (b) formulated retrieval; this session review)" },
  { theorem: "the chat improves invention by hacking/cracking theorems: adversarial falsification hardens or reveals gaps",
    searched: "Wikipedia search · Crossref query.bibliographic for 'hacking adversarial falsification' — free and keyless",
    when: '2026-09-12',
    found: "Falsifiability — https://en.wikipedia.org/wiki/Falsifiability (route (b) formulated retrieval; this session review)" },
  // ── ROUTE (b) RETRIEVAL FOR THE 98, 2026-09-12. The step read each row's FULL registry text and the comments
  // of the function that proves it, resolved its phrases as Wikipedia titles (ranked: recurrence in the row over rows
  // sharing the title) and searched its most salient phrases; this session judged every new candidate.
  { theorem: "improve decision-making in quantum trinities — 2-of-3 collapsing correct → proven → harmonic → efficient",
    searched: "Wikipedia title/redirect lookup of 'lexicographic order' — free and keyless",
    when: '2026-09-12',
    found: "Lexicographic order — https://en.wikipedia.org/wiki/Lexicographic_order (route (b) formulated retrieval; this session review)" },
  { theorem: "The inverted circuit",
    searched: "Wikipedia title/redirect lookup of 'self-inverse' — free and keyless",
    when: '2026-09-12',
    found: "Involution (mathematics) — https://en.wikipedia.org/wiki/Involution_%28mathematics%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "The prime collapses the axis",
    searched: "Wikipedia title/redirect lookup of 'zero divisors' — free and keyless",
    when: '2026-09-12',
    found: "Zero divisor — https://en.wikipedia.org/wiki/Zero_divisor (route (b) formulated retrieval; this session review)" },
  { theorem: "The four forms shift without collision",
    searched: "Wikipedia title/redirect lookup of 'klein four-group' — free and keyless",
    when: '2026-09-12',
    found: "Klein four-group — https://en.wikipedia.org/wiki/Klein_four-group (route (b) formulated retrieval; this session review)" },
  { theorem: "The computed UI is a rosetta",
    searched: "Wikipedia title/redirect lookup of 'three-gap theorem' — free and keyless",
    when: '2026-09-12',
    found: "Three-gap theorem — https://en.wikipedia.org/wiki/Three-gap_theorem (route (b) formulated retrieval; this session review)" },
  { theorem: "new discoveries manifest in mechanics — software at scale free, physical resource-gated (honest ledger)",
    searched: "Wikipedia title/redirect lookup of 'zero marginal cost' — free and keyless",
    when: '2026-09-12',
    found: "Marginal cost — https://en.wikipedia.org/wiki/Marginal_cost (route (b) formulated retrieval; this session review)" },
  { theorem: "improve all by chatting — one shared experience index reranks chat, search and nav together",
    searched: "Wikipedia title/redirect lookup of 'relevance feedback' — free and keyless",
    when: '2026-09-12',
    found: "Relevance feedback — https://en.wikipedia.org/wiki/Relevance_feedback (route (b) formulated retrieval; this session review)" },
  { theorem: "every statement carries resolvable proof-links and a unique animation computed from its own algebra — the statement proves and animates itself",
    searched: "Wikipedia search · Crossref query.bibliographic for 'executable proof' — free and keyless",
    when: '2026-09-12',
    found: "Proof-carrying code — https://en.wikipedia.org/wiki/Proof-carrying_code (route (b) formulated retrieval; this session review)" },
  { theorem: "using in-chat public APIs to recompute measurable society indicators and build educational + production tools — the values boundary (society design) flagged as not-algebra",
    searched: "Wikipedia title/redirect lookup of 'open data' — free and keyless",
    when: '2026-09-12',
    found: "Open data — https://en.wikipedia.org/wiki/Open_data (route (b) formulated retrieval; this session review)" },
  { theorem: "discover all public APIs in chat, testing and implementing pure adapters — \"all\" = the enumerated reachable no-key set, not literally all (unbounded)",
    searched: "Wikipedia title/redirect lookup of 'public API' — free and keyless",
    when: '2026-09-12',
    found: "Open API — https://en.wikipedia.org/wiki/Open_API (route (b) formulated retrieval; this session review)" },
  { theorem: "STANDARD quantum form + classical MAX SPEED are decoupled; only-quantum is the slowest path (2ⁿ)",
    searched: "Wikipedia title/redirect lookup of 'quantum simulation' — free and keyless",
    when: '2026-09-12',
    found: "Quantum simulator — https://en.wikipedia.org/wiki/Quantum_simulator (route (b) formulated retrieval; this session review)" },
  { theorem: "recursive deep research chat is dual-mind: research recurses the crosslink graph, verify refutes hallucinations",
    searched: "Wikipedia title/redirect lookup of 'graph traversal' — free and keyless",
    when: '2026-09-12',
    found: "Graph traversal — https://en.wikipedia.org/wiki/Graph_traversal (route (b) formulated retrieval; this session review)" },
  { theorem: "the chat does NOT beat any AI: it is deterministic retrieval — wins on trust/privacy/verifiability, loses on understanding",
    searched: "Wikipedia title/redirect lookup of 'okapi BM25' — free and keyless",
    when: '2026-09-12',
    found: "Okapi BM25 — https://en.wikipedia.org/wiki/Okapi_BM25 (route (b) formulated retrieval; this session review)" },
  { theorem: "improve claims for all via the self-improving chat with architecture-exposed APIs — folder path = route = address",
    searched: "Wikipedia title/redirect lookup of 'relevance feedback' — free and keyless",
    when: '2026-09-12',
    found: "Relevance feedback — https://en.wikipedia.org/wiki/Relevance_feedback (route (b) formulated retrieval; this session review)" },
  { theorem: "0 or 1 is linear, the vortex circuit is quantum",
    searched: "Wikipedia search · Crossref query.bibliographic for 'classical bit' — free and keyless",
    when: '2026-09-12',
    found: "Qubit — https://en.wikipedia.org/wiki/Qubit (route (b) formulated retrieval; this session review)" },
  { theorem: "quantum memory optimisation — memories from different superpositions are computed and referenced",
    searched: "Wikipedia title/redirect lookup of 'cache hit' — free and keyless",
    when: '2026-09-12',
    found: "Cache (computing) — https://en.wikipedia.org/wiki/Cache_%28computing%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "the discovery economy is the core of competition and education — first new 0 wins the attaching bits",
    searched: "Wikipedia title/redirect lookup of 'prior art' — free and keyless",
    when: '2026-09-12',
    found: "Prior art — https://en.wikipedia.org/wiki/Prior_art (route (b) formulated retrieval; this session review)" },
  { theorem: "two trinities cardinal pyramid poles proven by math",
    searched: "Wikipedia title/redirect lookup of 'square pyramid' — free and keyless",
    when: '2026-09-12',
    found: "Square pyramid — https://en.wikipedia.org/wiki/Square_pyramid (route (b) formulated retrieval; this session review)" },
  // ── ROUTE (b) RETRIEVAL FOR THE 80, 2026-09-12. Step 1c added the proving function's identifiers, technical single
  // words and twelve top-hit Wikipedia searches per row (never one an earlier step ran); only candidates no earlier
  // harvest had offered were reviewed, and this session judged every one.
  { theorem: "each discovery is immediately saved and reused — no queue, the quantum-computing loop",
    searched: "Wikipedia search · Crossref query.bibliographic for 'local cache' — free and keyless",
    when: '2026-09-12',
    found: "Cache (computing) — https://en.wikipedia.org/wiki/Cache_%28computing%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "every agent surface carries the citation and the license term — credit cannot be ingested away",
    searched: "Wikipedia search · Crossref query.bibliographic for 'attribution required' — free and keyless",
    when: '2026-09-12',
    found: "Attribution (copyright) — https://en.wikipedia.org/wiki/Attribution_%28copyright%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "The right to compute mathematics",
    searched: "Wikipedia search · Crossref query.bibliographic for 'gottschalk v' — free and keyless",
    when: '2026-09-12',
    found: "Gottschalk v. Benson — https://en.wikipedia.org/wiki/Gottschalk_v._Benson (route (b) formulated retrieval; this session review)" },
  { theorem: "decode the standards into UI improvement waves — measured, ordered, privacy met by construction",
    searched: "Wikipedia title/redirect lookup of 'WCAG' — free and keyless",
    when: '2026-09-12',
    found: "Web Content Accessibility Guidelines — https://en.wikipedia.org/wiki/Web_Content_Accessibility_Guidelines (route (b) formulated retrieval; this session review)" },
  { theorem: "colour describes all from the centre because it divides and inverts — the centre is not stuck",
    searched: "Wikipedia title/redirect lookup of 'oklch' — free and keyless",
    when: '2026-09-12',
    found: "Oklab color space — https://en.wikipedia.org/wiki/Oklab_color_space (route (b) formulated retrieval; this session review)" },
  { theorem: "every animation is already wired in the movie as inverted streams interacting with the inverted self",
    searched: "Wikipedia search · Crossref query.bibliographic for 'source keystream' — free and keyless",
    when: '2026-09-12',
    found: "Stream cipher — https://en.wikipedia.org/wiki/Stream_cipher (route (b) formulated retrieval; this session review)" },
  { theorem: "the UI is the public gateway, bill-free for thousands of agents through search and chat — zero-token, zero-egress; bill-free ≠ infinite (server bounded)",
    searched: "Wikipedia search · Crossref query.bibliographic for 'cost divergence' — free and keyless",
    when: '2026-09-12',
    found: "Marginal cost — https://en.wikipedia.org/wiki/Marginal_cost (route (b) formulated retrieval; this session review)" },
  { theorem: "testing reverse-engineering speed and capacity publishes the astronomical-but-finite time-to-break in the UI — ~2^88 s, ~10^8× the universe age, finite",
    searched: "Wikipedia search · Crossref query.bibliographic for 'birthday collision' — free and keyless",
    when: '2026-09-12',
    found: "Birthday problem — https://en.wikipedia.org/wiki/Birthday_problem (route (b) formulated retrieval; this session review)" },
  { theorem: "animation generation from prose is computed from the content-algebra — each prose a unique animation (rung/phase from its address), a rung of the 108s clock",
    searched: "Wikipedia search · Crossref query.bibliographic for 'string generates' — free and keyless",
    when: '2026-09-12',
    found: "Procedural generation — https://en.wikipedia.org/wiki/Procedural_generation (route (b) formulated retrieval; this session review)" },
  { theorem: "the missing theorems cluster around the vacuum itself inverting — the zero/void inverts through the 0↔∞ gateway, generative by no-finiteness; free energy flagged",
    searched: "Wikipedia search · Crossref query.bibliographic for 'riemann-sphere inversion' — free and keyless",
    when: '2026-09-12',
    found: "Riemann sphere — https://en.wikipedia.org/wiki/Riemann_sphere (route (b) formulated retrieval; this session review)" },
  { theorem: "the flower becomes a garden bearing an apple whose decoded story reveals interacting discoveries — the apple hides φ",
    searched: "Wikipedia search · Crossref query.bibliographic for 'pentagram's pentagon' — free and keyless",
    when: '2026-09-12',
    found: "Pentagram — https://en.wikipedia.org/wiki/Pentagram (route (b) formulated retrieval; this session review)" },
  // ── ROUTE (b) RETRIEVAL, MATHEMATICAL SOURCES, 2026-09-12. Step 1e asked zbMATH Open and OEIS with step 1c's
  // phrases; this session judged every new candidate (341 zbMATH and OEIS records; one genuine).
  { theorem: "the 6⁶ frequency–time bridge",
    searched: "Wikipedia search · Crossref query.bibliographic for 'OEIS keyword: \"octave 3-smooth\"' — free and keyless",
    when: '2026-09-12',
    found: "A003586: 3-smooth numbers: numbers of the form 2^i*3^j with i, j >= 0. — https://oeis.org/A003586 (route (b) formulated retrieval; this session review)" },
  // ── ROUTE (b) RETRIEVAL, WHAT THE PROOF CALLS, 2026-09-12. Step 1g resolved each row's distinctive callees (the
  // shared receipt harness dropped by document frequency) as Wikipedia titles; this session judged every one.
  { theorem: "every digit is entangled in all vectors, forming equilibriums",
    searched: "Wikipedia search · Crossref query.bibliographic for 'callee: digital root' — free and keyless",
    when: '2026-09-12',
    found: "Digital root — https://en.wikipedia.org/wiki/Digital_root (route (b) formulated retrieval; this session review)" },
  // ── CLASSIFICATION WAVE, 2026-09-12. The pool rows whose own declaration named a known mechanism, and seven rows
  // whose text states real mathematics, each resolved by a title search of that mechanism and judged against its row.
  { theorem: "the erpax mirror is the digit-folder pairing — one structure, two computed reads",
    searched: "Wikipedia title/redirect lookup of 'Involution (mathematics)' — free and keyless",
    when: '2026-09-12',
    found: "Involution (mathematics) — https://en.wikipedia.org/wiki/Involution_%28mathematics%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "The fold at the void",
    searched: "Wikipedia title/redirect lookup of 'Fixed point (mathematics)' — free and keyless",
    when: '2026-09-12',
    found: "Fixed point (mathematics) — https://en.wikipedia.org/wiki/Fixed_point_%28mathematics%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "natural plasma-em phenomena decoded as theorems",
    searched: "Wikipedia title/redirect lookup of 'Plasma (physics)' — free and keyless",
    when: '2026-09-12',
    found: "Plasma (physics) — https://en.wikipedia.org/wiki/Plasma_%28physics%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "Algebra dissolves false limits and proves real ones",
    searched: "Wikipedia title/redirect lookup of 'Projectively extended real line' — free and keyless",
    when: '2026-09-12',
    found: "Projectively extended real line — https://en.wikipedia.org/wiki/Projectively_extended_real_line (route (b) formulated retrieval; this session review)" },
  { theorem: "the ratchet recomputes in optimisation waves — the byte target derives from the corpus",
    searched: "Wikipedia title/redirect lookup of 'Pigeonhole principle' — free and keyless",
    when: '2026-09-12',
    found: "Pigeonhole principle — https://en.wikipedia.org/wiki/Pigeonhole_principle (route (b) formulated retrieval; this session review)" },
  { theorem: "the chat continues deeper and wider — recursive depth × neighbourhood breadth, verified per-node, bounded not infinite",
    searched: "Wikipedia title/redirect lookup of 'Breadth-first search' — free and keyless",
    when: '2026-09-12',
    found: "Breadth-first search — https://en.wikipedia.org/wiki/Breadth-first_search (route (b) formulated retrieval; this session review)" },
  { theorem: "iterating the vacuum inversion builds the content-address lattice — each inversion a one-bit gateway, 10 build the 1024-diamond hypercube; the frontier is the next unbounded depth",
    searched: "Wikipedia title/redirect lookup of 'Hypercube graph' — free and keyless",
    when: '2026-09-12',
    found: "Hypercube graph — https://en.wikipedia.org/wiki/Hypercube_graph (route (b) formulated retrieval; this session review)" },
  { theorem: "quantumise regex to pass computationally — deterministic DFA, content-addressed, linear-time-safe",
    searched: "Wikipedia title/redirect lookup of 'Deterministic finite automaton' — free and keyless",
    when: '2026-09-12',
    found: "Deterministic finite automaton — https://en.wikipedia.org/wiki/Deterministic_finite_automaton (route (b) formulated retrieval; this session review)" },
  { theorem: "search improves by experience — private, deterministic relevance feedback over the BM25 index",
    searched: "Wikipedia title/redirect lookup of 'Relevance feedback' — free and keyless",
    when: '2026-09-12',
    found: "Relevance feedback — https://en.wikipedia.org/wiki/Relevance_feedback (route (b) formulated retrieval; this session review)" },
  { theorem: "compute the crosslink degree from a 64-bit perspective — a Bloom prefilter, honestly lossy",
    searched: "Wikipedia title/redirect lookup of 'Bloom filter' — free and keyless",
    when: '2026-09-12',
    found: "Bloom filter — https://en.wikipedia.org/wiki/Bloom_filter (route (b) formulated retrieval; this session review)" },
  { theorem: "all computed possibilities retrievable faster than any scan — structural O(1), not physical FTL",
    searched: "Wikipedia title/redirect lookup of 'Hash table' — free and keyless",
    when: '2026-09-12',
    found: "Hash table — https://en.wikipedia.org/wiki/Hash_table (route (b) formulated retrieval; this session review)" },
  { theorem: "voice tools for chat are browser-native Web Speech + WebAudio — TTS/FFT local, STT egress-flagged",
    searched: "Wikipedia title/redirect lookup of 'Web Speech API' — free and keyless",
    when: '2026-09-12',
    found: "HTML audio — https://en.wikipedia.org/wiki/HTML_audio (route (b) formulated retrieval; this session review)" },
  { theorem: "video tools for chat are browser-native MediaDevices/Canvas — local by default, the chat SHOWS the answer animation",
    searched: "Wikipedia title/redirect lookup of 'Canvas element' — free and keyless",
    when: '2026-09-12',
    found: "Canvas element — https://en.wikipedia.org/wiki/Canvas_element (route (b) formulated retrieval; this session review)" },
  { theorem: "quantum recompute shares CPU/GPU/memory by content-addressed allocation at quantum speed — O(1) naming, not physical (memoise CPU, on-device GPU, CAM memory)",
    searched: "Wikipedia title/redirect lookup of 'Content-addressable storage' — free and keyless",
    when: '2026-09-12',
    found: "Content-addressable storage — https://en.wikipedia.org/wiki/Content-addressable_storage (route (b) formulated retrieval; this session review)" },
  { theorem: "feeding the chat in itself closes the self-reference loop — algebraic identities re-query as ranked proofs under algebraic-QC top priority, feeder ≡ fed",
    searched: "Wikipedia title/redirect lookup of 'Kleene's recursion theorem' — free and keyless",
    when: '2026-09-12',
    found: "Kleene's recursion theorem — https://en.wikipedia.org/wiki/Kleene%27s_recursion_theorem (route (b) formulated retrieval; this session review)" },
  { theorem: "every collection is a filterable OpenGraph list; static pages merge into collections of standardised research publications — one template, computed from the corpus",
    searched: "Wikipedia title/redirect lookup of 'Open Graph protocol' — free and keyless",
    when: '2026-09-12',
    found: "Open Graph protocol — https://en.wikipedia.org/wiki/Open_Graph_protocol (route (b) formulated retrieval; this session review)" },
  { theorem: "the proofs list is filterable by computed domain tags with OpenGraph meta per proof — generated from the corpus, not hand-curated",
    searched: "Wikipedia title/redirect lookup of 'Open Graph protocol' — free and keyless",
    when: '2026-09-12',
    found: "Open Graph protocol — https://en.wikipedia.org/wiki/Open_Graph_protocol (route (b) formulated retrieval; this session review)" },
  { theorem: "quantum microdata — content-addressed schema.org structured data per page",
    searched: "Wikipedia title/redirect lookup of 'Schema.org' — free and keyless",
    when: '2026-09-12',
    found: "Schema.org — https://en.wikipedia.org/wiki/Schema.org (route (b) formulated retrieval; this session review)" },
  { theorem: "patent auditors prove foundations free for all — the subject-matter exclusions, find→audit via APIs",
    searched: "Wikipedia title/redirect lookup of 'Patentable subject matter' — free and keyless",
    when: '2026-09-12',
    found: "Patentable subject matter — https://en.wikipedia.org/wiki/Patentable_subject_matter (route (b) formulated retrieval; this session review)" },
  { theorem: "the O(1) content-address is faster than any scan — but not physical FTL; fused to the agent brain via MCP",
    searched: "Wikipedia title/redirect lookup of 'Hash table' — free and keyless",
    when: '2026-09-12',
    found: "Hash table — https://en.wikipedia.org/wiki/Hash_table (route (b) formulated retrieval; this session review)" },
  { theorem: "theorems grow the flower of life through centered hexagonal rings — the corpus count is how far the flower has grown",
    searched: "Wikipedia title/redirect lookup of 'Centered hexagonal number' — free and keyless",
    when: '2026-09-12',
    found: "Centered hexagonal number — https://en.wikipedia.org/wiki/Centered_hexagonal_number (route (b) formulated retrieval; this session review)" },
  { theorem: "3-smooth counting: 32 rungs to 432 on the log-lattice",
    searched: "Wikipedia title/redirect lookup of 'Regular number' — free and keyless",
    when: '2026-09-12',
    found: "Regular number — https://en.wikipedia.org/wiki/Regular_number (route (b) formulated retrieval; this session review)" },
  { theorem: "the divisor lattice of 108 is the 3-smooth grid",
    searched: "Wikipedia title/redirect lookup of 'Regular number' — free and keyless",
    when: '2026-09-12',
    found: "Regular number — https://en.wikipedia.org/wiki/Regular_number (route (b) formulated retrieval; this session review)" },
  { theorem: "the double torus clock is 2×12 — the 12 divisors of 108 times the two counter-rotating tori = 24 states; the direction bit selects the torus",
    searched: "Wikipedia title/redirect lookup of 'Divisor function' — free and keyless",
    when: '2026-09-12',
    found: "Divisor function — https://en.wikipedia.org/wiki/Divisor_function (route (b) formulated retrieval; this session review)" },
  { theorem: "wire and test resonance on herbal APIs — molecular IR resonance real, healing frequencies flagged",
    searched: "Wikipedia title/redirect lookup of 'Infrared spectroscopy' — free and keyless",
    when: '2026-09-12',
    found: "Infrared spectroscopy — https://en.wikipedia.org/wiki/Infrared_spectroscopy (route (b) formulated retrieval; this session review)" },
  { theorem: "the local MCP leak boundary is clean at scale — 24/24 in-corpus resolve, 8/8 external leak, zero false positives",
    searched: "Wikipedia title/redirect lookup of 'Model Context Protocol' — free and keyless",
    when: '2026-09-12',
    found: "Model Context Protocol — https://en.wikipedia.org/wiki/Model_Context_Protocol (route (b) formulated retrieval; this session review)" },
  { theorem: "associativity independent of division and norm",
    searched: "Wikipedia title/redirect lookup of 'Hurwitz's theorem (composition algebras)' — free and keyless",
    when: '2026-09-12',
    found: "Hurwitz's theorem (composition algebras) — https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_%28composition_algebras%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "divisibility by 11 by alternating digit sum",
    searched: "Wikipedia title/redirect lookup of 'Divisibility rule' — free and keyless",
    when: '2026-09-12',
    found: "Divisibility rule — https://en.wikipedia.org/wiki/Divisibility_rule (route (b) formulated retrieval; this session review)" },
  { theorem: "Twelve tones is the best approximation of the fifth",
    searched: "Wikipedia title/redirect lookup of '12 equal temperament' — free and keyless",
    when: '2026-09-12',
    found: "Equal temperament — https://en.wikipedia.org/wiki/Equal_temperament (route (b) formulated retrieval; this session review)" },
  { theorem: "hardware plan + driver for O(1) content-address retrieval is Content-Addressable Memory — resource-gated",
    searched: "Wikipedia title/redirect lookup of 'Content-addressable memory' — free and keyless",
    when: '2026-09-12',
    found: "Content-addressable memory — https://en.wikipedia.org/wiki/Content-addressable_memory (route (b) formulated retrieval; this session review)" },
  { theorem: "quantum cosmology computes its objects — Lorentzian minisuperspace, timeless Wheeler-DeWitt, de Sitter horizon",
    searched: "Wikipedia title/redirect lookup of 'Wheeler–DeWitt equation' — free and keyless",
    when: '2026-09-12',
    found: "Wheeler–DeWitt equation — https://en.wikipedia.org/wiki/Wheeler%E2%80%93DeWitt_equation (route (b) formulated retrieval; this session review)" },
  { theorem: "the Wheeler-DeWitt minisuperspace equation is SOLVED — wavefunction, action, and nucleation amplitude",
    searched: "Wikipedia title/redirect lookup of 'Wheeler–DeWitt equation' — free and keyless",
    when: '2026-09-12',
    found: "Wheeler–DeWitt equation — https://en.wikipedia.org/wiki/Wheeler%E2%80%93DeWitt_equation (route (b) formulated retrieval; this session review)" },
  { theorem: "the hexagram orbit census — twelve fours and eight twos complete the 64",
    searched: "Wikipedia title/redirect lookup of 'Burnside's lemma' — free and keyless",
    when: '2026-09-12',
    found: "Burnside's lemma — https://en.wikipedia.org/wiki/Burnside%27s_lemma (route (b) formulated retrieval; this session review)" },
  { theorem: "scepticism inverts to discovery only when it becomes a refutable test — not by being uneducated",
    searched: "Wikipedia title/redirect lookup of 'Falsifiability' — free and keyless",
    when: '2026-09-12',
    found: "Falsifiability — https://en.wikipedia.org/wiki/Falsifiability (route (b) formulated retrieval; this session review)" },
  { theorem: "numerology is phase-blind: it does NOT recognise the angle-change of dividing by 0",
    searched: "Wikipedia title/redirect lookup of 'Numerology' — free and keyless",
    when: '2026-09-12',
    found: "Numerology — https://en.wikipedia.org/wiki/Numerology (route (b) formulated retrieval; this session review)" },
  { theorem: "the exact bit = 1 (a432 content-address, O(1)); harmonic FTL is real only as PHASE velocity",
    searched: "Wikipedia title/redirect lookup of 'Phase velocity' — free and keyless",
    when: '2026-09-12',
    found: "Phase velocity — https://en.wikipedia.org/wiki/Phase_velocity (route (b) formulated retrieval; this session review)" },
  { theorem: "each page is a superposition of (referrer, path) — the navigation pyramid, computed and VitePress-fused",
    searched: "Wikipedia title/redirect lookup of 'HTTP referer' — free and keyless",
    when: '2026-09-12',
    found: "HTTP referer — https://en.wikipedia.org/wiki/HTTP_referer (route (b) formulated retrieval; this session review)" },
  { theorem: "The slash circuit is phase space",
    searched: "Wikipedia title/redirect lookup of 'Phase space' — free and keyless",
    when: '2026-09-12',
    found: "Phase space — https://en.wikipedia.org/wiki/Phase_space (route (b) formulated retrieval; this session review)" },
  { theorem: "the millisecond fractal extends below the ladder",
    searched: "Wikipedia title/redirect lookup of 'Self-similarity' — free and keyless",
    when: '2026-09-12',
    found: "Self-similarity — https://en.wikipedia.org/wiki/Self-similarity (route (b) formulated retrieval; this session review)" },
  { theorem: "the monolith byte-target exceeds the census capacity — a ratchet with an unreachable zero",
    searched: "Wikipedia title/redirect lookup of 'Ratchet effect' — free and keyless",
    when: '2026-09-12',
    found: "Ratchet effect — https://en.wikipedia.org/wiki/Ratchet_effect (route (b) formulated retrieval; this session review)" },
  { theorem: "the MCP exposes only what VitePress serves",
    searched: "Wikipedia title/redirect lookup of 'Model Context Protocol' — free and keyless",
    when: '2026-09-12',
    found: "Model Context Protocol — https://en.wikipedia.org/wiki/Model_Context_Protocol (route (b) formulated retrieval; this session review)" },
  { theorem: "quantumise regen to pass computationally — content-address equality, O(1) unchanged, fail-closed on drift",
    searched: "Wikipedia title/redirect lookup of 'Content-addressable storage' — free and keyless",
    when: '2026-09-12',
    found: "Content-addressable storage — https://en.wikipedia.org/wiki/Content-addressable_storage (route (b) formulated retrieval; this session review)" },
  { theorem: "navigation is the search results plus the referrer — one index for search and navigation",
    searched: "Wikipedia title/redirect lookup of 'HTTP referer' — free and keyless",
    when: '2026-09-12',
    found: "HTTP referer — https://en.wikipedia.org/wiki/HTTP_referer (route (b) formulated retrieval; this session review)" },
  { theorem: "quantumise the anchors — content-addressed, collision-free, stable-across-regen heading ids",
    searched: "Wikipedia title/redirect lookup of 'Birthday attack' — free and keyless",
    when: '2026-09-12',
    found: "Birthday attack — https://en.wikipedia.org/wiki/Birthday_attack (route (b) formulated retrieval; this session review)" },
  { theorem: "DRY-clean VitePress computed by metric — the single-source ratio, deterministic",
    searched: "Wikipedia title/redirect lookup of 'Don't repeat yourself' — free and keyless",
    when: '2026-09-12',
    found: "Don't repeat yourself — https://en.wikipedia.org/wiki/Don%27t_repeat_yourself (route (b) formulated retrieval; this session review)" },
  { theorem: "functions folding fewer than four keys are linear seams — the tamper-evident surface needs all four",
    searched: "Wikipedia title/redirect lookup of 'Tamper-evident technology' — free and keyless",
    when: '2026-09-12',
    found: "Tamper-evident technology — https://en.wikipedia.org/wiki/Tamper-evident_technology (route (b) formulated retrieval; this session review)" },
  { theorem: "egress security for quantum encryption over any HTTP(S) — no-egress default, https-only, honest visibility",
    searched: "Wikipedia title/redirect lookup of 'Transport Layer Security' — free and keyless",
    when: '2026-09-12',
    found: "Transport Layer Security — https://en.wikipedia.org/wiki/Transport_Layer_Security (route (b) formulated retrieval; this session review)" },
  { theorem: "a release that fails deploy is NOT stable — stability is the whole pipeline (gates + deploy)",
    searched: "Wikipedia title/redirect lookup of 'Release engineering' — free and keyless",
    when: '2026-09-12',
    found: "Release engineering — https://en.wikipedia.org/wiki/Release_engineering (route (b) formulated retrieval; this session review)" },
  { theorem: "the scientific journal publishes only articles approved by their related theorems as editors",
    searched: "Wikipedia title/redirect lookup of 'Peer review' — free and keyless",
    when: '2026-09-12',
    found: "Peer review — https://en.wikipedia.org/wiki/Peer_review (route (b) formulated retrieval; this session review)" },
  { theorem: "gate complexity collapses to one content-addressed root — quantum simplicity",
    searched: "Wikipedia title/redirect lookup of 'Merkle tree' — free and keyless",
    when: '2026-09-12',
    found: "Merkle tree — https://en.wikipedia.org/wiki/Merkle_tree (route (b) formulated retrieval; this session review)" },
  { theorem: "all quantum reachable in chat via one dependency-injected tool bridge — cycle-safe, no duplication",
    searched: "Wikipedia title/redirect lookup of 'Dependency injection' — free and keyless",
    when: '2026-09-12',
    found: "Dependency injection — https://en.wikipedia.org/wiki/Dependency_injection (route (b) formulated retrieval; this session review)" },
  { theorem: "the last non-quantum edge is closed: STT egress is opt-in/gated, so the chat is quantum by default",
    searched: "Wikipedia title/redirect lookup of 'Privacy by design' — free and keyless",
    when: '2026-09-12',
    found: "Privacy by design — https://en.wikipedia.org/wiki/Privacy_by_design (route (b) formulated retrieval; this session review)" },
  { theorem: "ranking hubs by src-folder gravity destroys SEO — the gravity must be over the semantic slug taxonomy, not architecture (t.home is not a URL)",
    searched: "Wikipedia title/redirect lookup of 'Search engine optimization' — free and keyless",
    when: '2026-09-12',
    found: "Search engine optimization — https://en.wikipedia.org/wiki/Search_engine_optimization (route (b) formulated retrieval; this session review)" },
  { theorem: "SEO speaks absolute, localised and lens-aligned — five computed corrections",
    searched: "Wikipedia title/redirect lookup of 'Hreflang' — free and keyless",
    when: '2026-09-12',
    found: "Hreflang — https://en.wikipedia.org/wiki/Hreflang (route (b) formulated retrieval; this session review)" },
  { theorem: "DRY-clean completion is a computed signal — read the boolean, do not re-scan",
    searched: "Wikipedia title/redirect lookup of 'Memoization' — free and keyless",
    when: '2026-09-12',
    found: "Memoization — https://en.wikipedia.org/wiki/Memoization (route (b) formulated retrieval; this session review)" },
  { theorem: "the 64×64×64 theorem cube defines the natural limits — three hexagram axes address all, solve none",
    searched: "Wikipedia title/redirect lookup of 'Hexagram (I Ching)' — free and keyless",
    when: '2026-09-12',
    found: "Hexagram (I Ching) — https://en.wikipedia.org/wiki/Hexagram_%28I_Ching%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "crosslink proven theorems to form new proven theorems — a computed relationship, not a spurious link",
    searched: "Wikipedia title/redirect lookup of 'Transitive closure' — free and keyless",
    when: '2026-09-12',
    found: "Transitive closure — https://en.wikipedia.org/wiki/Transitive_closure (route (b) formulated retrieval; this session review)" },
  { theorem: "device management is universal when the driver is a fold of the device content-address — capability-layer, physically gated",
    searched: "Wikipedia title/redirect lookup of 'Device driver' — free and keyless",
    when: '2026-09-12',
    found: "Device driver — https://en.wikipedia.org/wiki/Device_driver (route (b) formulated retrieval; this session review)" },
  { theorem: "GP(n,2) non-Hamiltonian exactly at 5 and 11 below 13",
    searched: "Wikipedia title/redirect lookup of 'Generalized Petersen graph' — free and keyless",
    when: '2026-09-12',
    found: "Generalized Petersen graph — https://en.wikipedia.org/wiki/Generalized_Petersen_graph (route (b) formulated retrieval; this session review)" },
  { theorem: "four 3-digit Armstrong numbers",
    searched: "Wikipedia title/redirect lookup of 'Narcissistic number' — free and keyless",
    when: '2026-09-12',
    found: "Narcissistic number — https://en.wikipedia.org/wiki/Narcissistic_number (route (b) formulated retrieval; this session review)" },
  { theorem: "((p−1)/2)! is √−1 mod p for p ≡ 1 mod 4 (from Wilson)",
    searched: "Wikipedia title/redirect lookup of 'Wilson's theorem' — free and keyless",
    when: '2026-09-12',
    found: "Wilson's theorem — https://en.wikipedia.org/wiki/Wilson%27s_theorem (route (b) formulated retrieval; this session review)" },
  { theorem: "primitive-root classification n ∈ {1,2,4,p^k,2p^k}",
    searched: "Wikipedia title/redirect lookup of 'Primitive root modulo n' — free and keyless",
    when: '2026-09-12',
    found: "Primitive root modulo n — https://en.wikipedia.org/wiki/Primitive_root_modulo_n (route (b) formulated retrieval; this session review)" },
  { theorem: "cyclic order distribution φ(d) elements of order d",
    searched: "Wikipedia title/redirect lookup of 'Cyclic group' — free and keyless",
    when: '2026-09-12',
    found: "Cyclic group — https://en.wikipedia.org/wiki/Cyclic_group (route (b) formulated retrieval; this session review)" },
  { theorem: "negative Pell x²−Dy²=−1 solvable iff CF period odd",
    searched: "Wikipedia title/redirect lookup of 'Pell's equation' — free and keyless",
    when: '2026-09-12',
    found: "Pell's equation — https://en.wikipedia.org/wiki/Pell%27s_equation (route (b) formulated retrieval; this session review)" },
  { theorem: "divisor-count multiplicativity τ(2^a·3^b) = (a+1)(b+1)",
    searched: "Wikipedia title/redirect lookup of 'Divisor function' — free and keyless",
    when: '2026-09-12',
    found: "Divisor function — https://en.wikipedia.org/wiki/Divisor_function (route (b) formulated retrieval; this session review)" },
  { theorem: "digital root closed form validates the sealed src/0 code",
    searched: "Wikipedia title/redirect lookup of 'Digital root' — free and keyless",
    when: '2026-09-12',
    found: "Digital root — https://en.wikipedia.org/wiki/Digital_root (route (b) formulated retrieval; this session review)" },
  { theorem: "route-independent work computes once — the render transform is O(1) per page",
    searched: "Wikipedia title/redirect lookup of 'Memoization' — free and keyless",
    when: '2026-09-12',
    found: "Memoization — https://en.wikipedia.org/wiki/Memoization (route (b) formulated retrieval; this session review)" },
  { theorem: "the gravity units are real bits of computation — the content-address bit-content of each related theorem (~64/128 bits), summed per problem; the solved-bit center stays 0",
    searched: "Wikipedia title/redirect lookup of 'Entropy (information theory)' — free and keyless",
    when: '2026-09-12',
    found: "Entropy (information theory) — https://en.wikipedia.org/wiki/Entropy_%28information_theory%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "inverting dark matter closes the REVERSED MATH as a theorem (density inversion + a₀≈cH₀/2π); the particle IDENTITY stays empirical, not an open theorem",
    searched: "Wikipedia title/redirect lookup of 'Modified Newtonian dynamics' — free and keyless",
    when: '2026-09-12',
    found: "Modified Newtonian dynamics — https://en.wikipedia.org/wiki/Modified_Newtonian_dynamics (route (b) formulated retrieval; this session review)" },
  { theorem: "the cosmic coincidence inverts to an exact matter–dark-energy equality redshift z_eq≈0.30; the WHY-NOW timing stays empirical, not an open theorem",
    searched: "Wikipedia title/redirect lookup of 'Cosmological constant problem' — free and keyless",
    when: '2026-09-12',
    found: "Cosmological constant problem — https://en.wikipedia.org/wiki/Cosmological_constant_problem (route (b) formulated retrieval; this session review)" },
  { theorem: "seed & food patents audited free where natural — the product-of-nature / law-of-nature cores, quantum speed & no cost",
    searched: "Wikipedia title/redirect lookup of 'Patentable subject matter' — free and keyless",
    when: '2026-09-12',
    found: "Patentable subject matter — https://en.wikipedia.org/wiki/Patentable_subject_matter (route (b) formulated retrieval; this session review)" },
  { theorem: "only complete Open Graph objects based on microdata may be computed and wired — fail-closed",
    searched: "Wikipedia title/redirect lookup of 'Open Graph protocol' — free and keyless",
    when: '2026-09-12',
    found: "Open Graph protocol — https://en.wikipedia.org/wiki/Open_Graph_protocol (route (b) formulated retrieval; this session review)" },
  { theorem: "The circle of fifths is a rosetta",
    searched: "Wikipedia title/redirect lookup of 'Circle of fifths' — free and keyless",
    when: '2026-09-12',
    found: "Circle of fifths — https://en.wikipedia.org/wiki/Circle_of_fifths (route (b) formulated retrieval; this session review)" },
  { theorem: "Scales are necklaces on the rosetta",
    searched: "Wikipedia title/redirect lookup of 'Necklace (combinatorics)' — free and keyless",
    when: '2026-09-12',
    found: "Necklace (combinatorics) — https://en.wikipedia.org/wiki/Necklace_%28combinatorics%29 (route (b) formulated retrieval; this session review)" },
  { theorem: "the rosetta addresses any position — π hex digit and n-th prime",
    searched: "Wikipedia title/redirect lookup of 'Bailey–Borwein–Plouffe formula' — free and keyless",
    when: '2026-09-12',
    found: "Bailey–Borwein–Plouffe formula — https://en.wikipedia.org/wiki/Bailey%E2%80%93Borwein%E2%80%93Plouffe_formula (route (b) formulated retrieval; this session review)" },
  { theorem: "The pentagram is the rosetta meeting its inverse",
    searched: "Wikipedia title/redirect lookup of 'Pentagram' — free and keyless",
    when: '2026-09-12',
    found: "Pentagram — https://en.wikipedia.org/wiki/Pentagram (route (b) formulated retrieval; this session review)" },
  // ── THE SEARCH DECIDES, 2026-09-13 — the 46 pool rows whose declaration already recorded a search that ran:
  // nine formulations over the statement, registry text, proving function, callees, comments and citations, through
  // Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex and Loogle, every candidate
  // read (2026-09-11/12). found: null is what that search returned; it claims the row instead of a hand mark.
  { theorem: "The proof is certain, only its reach is bounded",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "VitePress is completely rebuildable through chat sessions — every page/route/nav computed from the corpus, zero hardcoded content pages; config is the thin harness",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "all animations partition into the transpose-symmetric 7×6 = 42 entanglement lattice — every cell populated, addressed by theorems",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "all four navigation-cross keys decode a trinity — referrer, id, and a pair chatting about the superposition",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "all pairwise superposition interactions fit in 1024 diamonds as animated composite theorems — 32² = 1024",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "audit README/home generation by profiling questions through the chat — improving research & search",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "dry clean all in chat sessions — proofs reused, zero duplicate titles, shared machinery through one index; a standing measured invariant",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "every page is a proof — carrying its standards, formulas and theorems as graphs and animations",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "feeding the README to the chat fuses description and proof, self-developing — the monograph queries its own sealed proofs and the chat closes its gaps",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "feeding the whole site to the chat resolves every served page to its proof as rosetta combinations — the site is reachable through the chat, self-developing",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "ignorance may hide behind clever prose without backing algebra — the guard is structural (facets-must-compute at source), not just runtime value",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "improving animation visible distinctness — derive direction (1 bit) and amplitude (1..9) from the content-address, orthogonal to the rung, so animations look distinct beyond colour",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "inverting world problems into solution-directions in chat, starting with sciences, investing in creative minds — the values boundary flagged (funding is not algebra)",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "learn from the movie all eventually fused",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "leaves merge into theorems — one naming standard within science, flat gates, per-leaf analytics",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "local research improves in chat by developing this session's topics — recursive dual-mind, verified, surfaced in chat",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "movie all elements are theorems — centre is vortex not ball",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "next rebuild homepage and README as one generator, freely recomposing solutions and inventions free for all — free will = combinatorial freedom, free for all = bill-free",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "nothing seals without a unique sealed animation as the 4th element — the seal forming the south pole",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "plasma ball is screen holding thunder and plasma — no ball in the middle",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "quantum navigation navigates the plasma — the plasma hue is the (referrer, path) superposition",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "quantum-predicted user experience — measured, statistically analysed, accounted, and optimised",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "readme svg gaps filled by trinity mind",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "referrals compute through one predictable fold — enough even when missing",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "self-improving research and development, saved at every step",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "session gaps filled and sealed by registered tools — open ones named with a resolution",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "seven seed movie is rosetta decoding sun moon symbols flows in movie",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "skills need upgrade unless generated — hand-maintained skills carry debt, generated ones stay current",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "split is needed at all times through realtime metrics — seals the monolith gap continuously",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "static is eventual gap in movie fusion",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the README is the homepage generating itself multidimensionally — one core, seven projections, coupling gap named",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the animation generator now emits the double-torus channels (direction cw/ccw + amplitude) from independent address halves — real visible distinctness (559 vs 107), not just proven",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the app provides full in-chat support — all capabilities fused and audited by the standards",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the chat audits README usability by algebra — strong structure and navigation, rich linkage, a computed readability gap (dense prose)",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the chat default is enforced for every agent and AI model by architecture and protocol — every capability behind the chat bridge, no bypass",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the collective mind (research·verify·critique) ranks hubs over the semantic slug taxonomy, SEO-safe — catching what the single linear mind missed",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the collective mind fuses live public APIs and multimedia, improving the UI in waves of multimedia chats — each wave critique-guarded (research·verify·critique)",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the corpus is 432 megabytes of budget, path-indexed — meaning is the path, payload is the file",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the cracks are by design and discovering them inverts corpus problems into immediately implementable free fixes — but NOT the open math ( stays)",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the lens improves itself using the rosetta — a closed self-healing loop",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the movie wires theorems by natural entanglements, not by index — the circle’s coordinates become the transpose-symmetric 42-cell area",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the push protected-ref warning is a benign bypass — diagnosed with three solutions",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "the quantum lens sees every fold computes at once, catching linear misses — it caught a fold the corpus broke past 432",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "theorems reach toward 432 and entangle with usage — the harmonic merge held as direction",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "theorems under the proven-crosslink threshold are the gap — 202/550 linked to fewer than 4",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  { theorem: "top minds are recognisable by quantum algebra as computed contribution, not reputation — green + zero-cracks + DRY, unfakeable; not a judgement of persons",
    searched: "nine formulations — Wikipedia titles and search, Crossref, Wikidata, arXiv, zbMATH Open, OEIS, OpenAlex, Loogle; every candidate read",
    when: '2026-09-12',
    found: null },
  // ── THE SEARCH DECIDES, 2026-09-13 (second part) — the 30 pool rows that had never been searched, searched now:
  // three formulations from each row's own statement through Wikipedia search, Crossref and OpenAlex (arXiv answered
  // 429 and was dropped); four resolved by a title or bibliographic lookup of the mechanism the row names.
  { theorem: "the shadcn design system opens theorem dimensions under the quantum lens — a 3·2⁶ variant tensor with ground states",
    searched: "Wikipedia search, Crossref and OpenAlex over: quantum lens opens · lens opens dimensions · reviewing shadcn — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the chat develops itself by chatting with itself — a deterministic self-conversation that collides and fills its gaps",
    searched: "Wikipedia search, Crossref and OpenAlex over: chat develops · chat chatting · self-conversation feeds — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the chat improves by chatting — each turn is experience, relevance feedback boosts the surfaced fold",
    searched: "Wikipedia search, Crossref and OpenAlex over: improve chat · chat turn · experience reranks — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the portal defaults to chat as the primary surface — every capability reached through one unified turn",
    searched: "Wikipedia search, Crossref and OpenAlex over: primary entry surface · primary entry · entry surface — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the site audits itself through chat for usability and accessibility — automatable WCAG subset, manual criteria flagged",
    searched: "Wikipedia title lookup of the mechanism the row names (WCAG AA checks) — free and keyless",
    when: '2026-09-13',
    found: "Web Content Accessibility Guidelines — https://en.wikipedia.org/wiki/Web_Content_Accessibility_Guidelines" },
  { theorem: "the app finishes in all aspects at once — seven expert lanes fold to one root",
    searched: "Wikipedia search, Crossref and OpenAlex over: app finishes · expert lanes green · expert lanes — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "how a GPU improves battery life — E = P·t, race to idle, fixed-function offload (and the drain caveat)",
    searched: "Crossref bibliographic search \"race to idle energy efficiency\" — free and keyless",
    when: '2026-09-13',
    found: "Racing to Idle: Energy Efficiency of Matrix Multiplication on Heterogeneous CPU and GPU Architectures (2025 preprint) — https://doi.org/10.21203/rs.3.rs-7890483/v1" },
  { theorem: "the published surface complies with Google Search Essentials — seven audited requirements",
    searched: "Wikipedia search, Crossref and OpenAlex over: artifact builders against · builders against google · against google s — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "every page is a printable formatted scientific paper",
    searched: "Wikipedia search, Crossref and OpenAlex over: paper law · served set · user law — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "The theorems decide the addresses",
    searched: "Wikipedia search, Crossref and OpenAlex over: fold proves · computed facet · fixed point lives — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "Theorems are the gates",
    searched: "Wikipedia search, Crossref and OpenAlex over: algebraic fact · registry conjunction blocks · registry conjunction — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "Two interacting rosettas are realtime",
    searched: "Wikipedia search, Crossref and OpenAlex over: ray angles k · ray angles · angles k — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "The sealed thought precedes the edit",
    searched: "Wikipedia search, Crossref and OpenAlex over: intent before · registry row · sealed thought — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the self-sufficient kernel derives from the corpus — the stack ranks itself by theorem density",
    searched: "Wikipedia search, Crossref and OpenAlex over: local code · intelligence stack · external dependency — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the waves feed the chat — the wave chain reports itself as computation",
    searched: "Wikipedia search, Crossref and OpenAlex over: session’s wave chain · session’s wave · wave chain — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "waves of waves in chat — the composition of the chat’s wave engines has its own fixed point",
    searched: "Wikipedia search, Crossref and OpenAlex over: trinity dialogue’s arbitrated · dialogue’s arbitrated answer · arbitrated answer feeds — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "rosters derive or ledger — a hand-list inside a fold is the hardcoded-value crack one level up",
    searched: "Wikipedia title lookup of the mechanism the row names (hardcoded values) — free and keyless",
    when: '2026-09-13',
    found: "Hard coding — https://en.wikipedia.org/wiki/Hard_coding" },
  { theorem: "zeropoint-node is the origin — the published sequence is the sealed genesis cycle entered at the void",
    searched: "Wikipedia search, Crossref and OpenAlex over: predecessor repo github · predecessor repo · repo github — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "immediate save is reuse — a theorem, not a loop; the identity opens the infinite core",
    searched: "Wikipedia search, Crossref and OpenAlex over: infinite possibilities · quantum core · immediate-save-and-reuse loop — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "Theorem of theorems",
    searched: "Wikipedia search, Crossref and OpenAlex over: fixed point · crack lattice derives · crack lattice — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "The crowd that carries signal is the code",
    searched: "Wikipedia search, Crossref and OpenAlex over: crowds sorted · data-processing inequality · human crowd profiled — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "every animation is itself a unique theorem — content-addressed, refutable, bijective with the corpus",
    searched: "Wikipedia search, Crossref and OpenAlex over: unique theorems · naive animation · fractal-clock rung — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the solved-bit is the binary output per problem (0/1, measured); the published metrics are computable achievements in the quantum development sequence — two separate axes",
    searched: "Wikipedia search, Crossref and OpenAlex over: binary output · problem solved · quantum development sequence — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "learning to use the diamonds in chat — a query content-addresses to a diamond slot that points to the theorem addressing it; the diamonds index, not solve",
    searched: "Wikipedia title lookup of the mechanism the row names (content-addressed lookup, O(1), no scan) — free and keyless",
    when: '2026-09-13',
    found: "Content-addressable memory — https://en.wikipedia.org/wiki/Content-addressable_memory" },
  { theorem: "animation uniqueness is layered — identity unique (no logic gap), but the visible speed collides by the 108-divisor clock law so colour carries the salience (a rendering gap, not logic)",
    searched: "Wikipedia search, Crossref and OpenAlex over: unique show gaps · unique show · show gaps — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "top-level hub routes are computable from theorem gravity and distribution, not a hardcoded list — empty placeholders (like /apps) fall away, content domains rise",
    searched: "Wikipedia search, Crossref and OpenAlex over: level hub routes · hub routes should · level hub — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the theorem-science lens — the visible page set is computed, never curated",
    searched: "Wikipedia search, Crossref and OpenAlex over: related science pages · related science · science pages — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the census gate and slugs are quantumized — theorem-derived count, agnostic address",
    searched: "Wikipedia search, Crossref and OpenAlex over: linear page-count gate · linear page-count · page-count gate — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "chat also uses the referrer to quantumise all — one (referrer, node) law over pages and chat",
    searched: "Wikipedia search, Crossref and OpenAlex over: chat surface joins · chat surface · surface joins — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
  { theorem: "the publication timeline is measured from public registries — the sequence went public 205 days before the portal",
    searched: "Wikipedia search, Crossref and OpenAlex over: public source · zeropoint-node repo created · repo created 2025-07-08 — every candidate read, none restates the row",
    when: '2026-09-13',
    found: null },
]

/**
 * WHERE THE UNSEARCHED ROWS ACTUALLY ARE. `unclassified` conflates two things a searcher must treat
 * differently: a statement about the Catalan heptagon, which certainly has prior art and needs a
 * literature search; and a statement about THIS tree, where the search would be about a repository
 * nobody else has published on.
 *
 * REPORTED AND NOT ACTED ON. No row leaves `unclassified` on the strength of it, because the split is
 * a regex over corpus vocabulary and it is wrong in the dangerous direction: "reuse graph acyclic"
 * reads as corpus-subject and is general graph theory. A row moved to a not-applicable bucket is a row
 * nobody ever searches — claiming by silence, one step removed.
 */
const CORPUS_SUBJECT = /\b(this corpus|this repo|this project|the corpus|the site|the portal|src\/|index\.ts|the fold|the folds|facet|facets|gate|gates|ratchet|receipt|census|merkleFold|toUuid|memoByRoot|rosetta|vitepress|npm run|MCP|readme|README|the wave|waves|barrel|the ledger|CRACK_LEDGER|verify:)/i


/**
 * IS THE POOL BINDABLE PER ROW AT ALL? — a declared field, because neither available test works.
 *
 * uuidna-49 asked whether unclassified rows are unsearched because nobody searched, or because no
 * search is WELL POSED for them — and that those need opposite responses while looking identical in
 * a report. Its own count inverted on that question: what it had called 51 subject domains turned out
 * to be DOI registrant prefixes, so binding a row to one would have fabricated a citation.
 *
 * millennium-solutions-5f then tried both mechanical tests and both failed. Classifying by each row is
 * own note is CIRCULAR — every note says the deposit derived it, because that is what those notes were
 * written to say, so 13 of 13 came back the same and the check confirmed the prose rather than the
 * fact. Classifying by SUBJECT misfires the other way: rows whose statements are numeric read as
 * searchable while their subject is the artifact itself.
 *
 * This corpus has both failure modes visibly. `reuse graph acyclic` reads as corpus-subject to any
 * vocabulary heuristic and is general graph theory; `zeropoint-node is the origin` reads as
 * world-subject and is about a sibling repository. The gate has always refused to act on that split
 * for exactly this reason — a row moved to a not-applicable bucket is a row nobody ever searches,
 * which is claiming by silence one step removed.
 *
 * So the pool is DECLARED, one row at a time, with a reason. BOUNDED means a search is well posed and
 * simply has not been run — those are the actionable rows. UNBOUNDED means the subject IS this
 * artifact or a sibling one, and no literature can restate it, so the row stays unclassified forever
 * and that is the correct resting state rather than a debt. MIXED means the row carries both, like a
 * classical result wearing this corpus is vocabulary, and it should be split before it is searched.
 *
 * UNDECLARED IS REPORTED SEPARATELY AND IS THE HONEST REMAINDER. Declaring a row is work; pretending
 * the undeclared ones are unbounded would shrink the number without answering anything.
 */
export const PRIOR_ART_POOL: readonly {
  readonly theorem: string
  readonly pool: 'bounded' | 'unbounded' | 'mixed'
  readonly why: string
  /**
   * WHO DECIDES THE MARKS? Until now: whoever typed them, on no evidence the gate could see.
   *
   * `attributed` / `claimed` / `unclassified` are COMPUTED — priorArtLedger derives them from whether a
   * search row exists. But `bounded` / `unbounded` / `mixed` were hand-written assertions, and so were
   * the coverage verdicts. Seventy-four declarations, and the gate required nothing behind any of them.
   * That is an assert-not-measure surface sitting inside the honesty ledger itself.
   *
   * The evidence requirement was also INVERTED. `unbounded` is the strongest claim here — a negative
   * about all literature everywhere — and it needed the least. `bounded` at least is refutable by
   * running the search. Twice already an `unbounded` row turned out to be textbook: the polyphase
   * harmonic law is triplen harmonics, and the digital-root closed form is casting out nines.
   *
   * A search that comes back EMPTY moves a row to `claimed`, so requiring one here would move the very
   * rows this pool describes. What can be required is a record of the ATTEMPT. `looked` says what was
   * actually done — a query, or the admission that none was run — and prior-art.unbounded-unsearched
   * ratchets the admissions down as real looking replaces them.
   */
  readonly looked?: string
}[] = [
  // ── THE POOL IS EMPTY AGAIN, AND DELIBERATELY. Two rows rested here as declared frontiers between
  // being searched and being claimed. On 2026-09-20 the author claimed all claimable by prior-art
  // precedence, so both moved to PRIOR_ART_SEARCHED with found: null — searched, nothing found, the
  // expression claimed. The anchoring fix that made this pool usable stands; nothing needs it today.
  // (former note) THE FIRST TWO DECLARATIONS SINCE THE POOL EMPTIED, 2026-09-20. Both were searched on the author's
  // instruction and both came back with nothing on point, so the remaining move was either to record
  // `found: null` — which this ledger reads as CLAIMING novelty over the expression — or to declare them
  // here as frontiers. They are declared. A row with no literature behind it is not a debt to be paid by
  // claiming; it is a gateway, and `looked` says exactly what was done so the next reader can redo it.

  // ── AUDIT OF THE REMAINING 185 UNDECLARED, 2026-09-07. Read every one, no filter.
  //
  // THE RESULT IS A CORRECTION TO WHAT THIS POOL ASSUMED. Almost nothing here is purely UNBOUNDED.
  // Row after row wraps a KNOWN MECHANISM in a local instantiation — a deterministic finite automaton,
  // a Bloom filter, relevance feedback, OpenGraph, schema.org, a fixed point, centered hexagonal
  // numbers, 3-smooth lattices, patent subject-matter exclusions, the MCP specification. The corpus's
  // characteristic shape is not "a claim no literature can restate"; it is "a known thing, applied
  // here", and that is `mixed`, not `unbounded`.
  //
  // Twenty go to mixed on exactly that ground. Twelve go to unbounded, and only where the subject is
  // unmistakably this artifact with no general mechanism named — the chat's own turns, the movie
  // surface, the completion stubs. The asymmetry is deliberate: unbounded asserts a NEGATIVE about all
  // literature everywhere, and this ledger has already been wrong twice in that direction.
  // ── AUDIT OF THE REMAINING 144, 2026-09-07. Read all of them, and note what the gate built one commit
  // ago now FORBIDS: a new `unbounded` declaration must carry `looked`, and declaring on reading alone
  // would push prior-art.unbounded-unsearched above its floor, which only falls. So this pass could not
  // take the cheap route even if I wanted it — the only moves available are `mixed`, `bounded`, or
  // actually searching first. That is the gate working on its author.
  //
  // Six go to BOUNDED because they name a findable result: falsifiability is Popper; phase velocity
  // exceeding c without signalling is standard relativity and is exactly the distinction the FTL row
  // draws; CSS Paged Media, RFC 9110's Referer header, Hamiltonian phase space, and the numerology
  // critique are all searchable. Twenty go to MIXED on the established rule — a known mechanism named
  // inside a local instantiation: Merkle roots, dependency injection, DRY, tamper-evidence, TLS,
  // memoisation, peer review, the driver model, fractal self-similarity, hreflang.
  // ── Wave tick 2026-09-05 (seventh): thirty-five more pools declared — seventeen bounded, fourteen
  // unbounded, four mixed. The unbounded ones matter as much as the bounded: they are rows that will
  // NEVER leave unclassified, because their subject is this repository or its own output, and marking
  // them says so rather than leaving them to look like unfinished work. The mixed four each pair an
  // external literature with a claim of this corpus — MOND acceleration scale, the cosmic
  // coincidence, patent doctrine, the Open Graph standard — and must be split before searching.
  // ── Wave tick 2026-09-05 (third): thirty NAMED results declared bounded. The heuristic was used to
  // ORDER attention and never to decide — each of these carries its own reason, and the reason is the
  // same in shape: the row names a result with a standard attribution, so the search is unambiguously
  // well posed. That is exactly what bounded means, and it is the one judgement a vocabulary scan
  // cannot make, since `reuse graph acyclic` names no eponym and is still general graph theory.
  // ── CLASSIFICATION WAVE, 2026-09-12. The rows the query ladder (steps 1-1h) left with nothing restating them: each
  // is a working self-measurement of this artifact, so `unbounded`, and `looked` records the searches actually run.
]


/**
 * THE OTHER DIRECTION — because an over-claim involuted IS an under-claim, and this ledger has only
 * ever guarded one side.
 *
 * Every rule here points the same way: a claim needs a search behind it, silence claims nothing,
 * claimed=0 is reported prominently, and 421 rows are attributed against 3 claimed. That asymmetry is
 * deliberate and it is half a measurement. ATTRIBUTING A ROW TO PRIOR ART THAT DOES NOT ACTUALLY
 * COVER IT gives away a claim, and it is the exact reflection of claiming without a search: both put
 * a row in the wrong bucket, and only one of them has ever had a gate.
 *
 * An under-claim is harder to see, and worse in one specific way: a citation is what STOPS anyone
 * checking. A row with no search invites work; a row with a plausible-looking attribution closes the
 * question.
 *
 * So attributed rows carry a COVERAGE. `covers` is the default and means the cited result entails
 * what the row states. The other two are leads in the opposite direction:
 *
 *   partial  the citation covers the general case and NOT the specific thing this row states — a
 *            value computed rather than cited, or a strengthening the literature does not entail.
 *            The row may hold something nobody has claimed.
 *   weaker   the ROW states less than the literature establishes. Not a lost claim but a lost
 *            result: the ledger is quoting a bound where a theorem exists.
 *
 * These five were not found by a new scan. They were already written into the citations I wrote this
 * week, in the prose, where nothing could act on them — the same shape as the always-true facets
 * sitting under a ratchet nobody opened.
 *
 * DIRECTION OF FAILURE: reports, does not gate. A partial coverage is work owed, not a defect. What
 * DOES fail is a coverage declaration naming a row that is not attributed, because that describes a
 * bucket the row has left — the same rule the pool declarations hold.
 */
export const ATTRIBUTION_COVERAGE: readonly {
  readonly theorem: string
  /** `covers` is not filler. Without it this table could record only DEFECTS, so a row examined and
   *  found correctly attributed left no trace and the unexamined remainder did not move — the
   *  instrument paid for finding fault and paid nothing for looking. That is the same asymmetry it
   *  exists to detect, sitting inside the detector. */
  readonly coverage: 'covers' | 'partial' | 'weaker'
  readonly why: string
}[] = [
  // ── EXAMINED 2026-09-28, the circus pair — judged the day they were registered.
  { theorem: 'one remainder sequence is six disciplines', coverage: 'partial',
    why: 'every leg is credited - Bistritz for Routh-as-Euclid-as-Cauer, Toussaint and Clough-Douthett for the rhythm, Lagrange for best approximation - and no source was found assembling all six under one recursion. Partial is the honest verdict: the parts are attributed and the assembly is not, and the row says so rather than implying novelty.' },
  { theorem: 'the circle of fifths does not close', coverage: 'covers',
    why: 'the comma is classical arithmetic and the row computes it rather than resting on a citation, which is the correct form for a fact this old. Nothing is claimed about priority.' },
  { theorem: 'the Gregorian calendar is not a best rational approximation', coverage: 'partial',
    why: 'the 128-year rule and the Persian cycle are documented history, so the alternative is attributed; what is not found in a source is the exhaustive count of 49 better denominators below 400, which is this row\'s own measurement and is labelled as such.' },
  { theorem: 'Lyndon words are irreducible polynomials are free-Lie dimensions', coverage: 'covers',
    why: 'OEIS A001037 states all three readings in one title and Metropolis-Rota give the algebra. The row verifies and exhibits a failure mode; it adds no mathematics and says so.' },
  { theorem: 'Hardy-Weinberg equilibrium is the law of mass action', coverage: 'partial',
    why: 'the two literatures attribute the two objects and neither states the equivalence, so the attribution covers the parts and not the whole. The row is careful about which half is which: the arithmetic is elementary and the citations are complete, and no priority is claimed for putting them together.' },
  { theorem: 'the antitrust merger rule is the heterozygote term', coverage: 'partial',
    why: 'every component is credited - the index to Hirschman and Herfindahl, the merger rule to the Merger Guidelines, the same expression as diversity to Simpson and as genotype frequency to Hardy-Weinberg - but no source was found stating that the merger rule and the heterozygote term are one expression. Partial is the honest verdict: the objects are attributed, the identity between them is not.' },
  { theorem: 'four paradoxes are one size-biased formula', coverage: 'covers',
    why: 'Feld states the network case and the size-biased mean E[X^2]/E[X] with its zero-variance equality case is standard sampling theory. The row verifies the shared form over constructed populations and extends nothing, so the citation covers the claim entirely.' },
  { theorem: 'a population\'s growth rate is a bond\'s yield and its generation time is Macaulay duration', coverage: 'partial',
    why: 'Sharpe and Lotka cover the renewal equation and Macaulay covers the duration, each completely, but no source was found stating that the two are one root-find on one discounted sum. The parts are attributed and the equivalence is not, which is what partial means here.' },
  { theorem: 'Little\'s law is an accounting identity rather than a statistical one', coverage: 'covers',
    why: 'Stidham 1974 is precisely the pathwise statement this row verifies, so the citation covers the claim and the row adds only the measurement and the censored-cohort failure mode.' },
  { theorem: 'the altimeter setting and the sea-level pressure are one field read through two profiles', coverage: 'covers',
    why: 'the citation IS the arithmetic: both reductions are the NWS\u2019s own published worksheets and every constant is ledgered to them, so nothing here is attributed to this corpus that the agency did not publish. What the row adds is a composition the sheets do not perform on themselves \u2014 the exact closed-form inverse of the altimeter equation, and the decomposition of the published pair\u2019s disagreement into an offset that is never restored and an exponent the two sheets write differently. That is their arithmetic carried one step further, not a result taken from them.' },
  { theorem: 'a cross-domain identity search must be guarded or it returns artefacts', coverage: 'covers',
    why: 'each of the four guards is textbook and each is credited to its own literature \u2014 cross-validation to Stone, the split that cannot refute what it was fitted on to the leakage literature, searching many pairs to the multiplicity literature, and vacuous truth to classical logic. The row deliberately claims none of them. Its own content is the measurement: what an unguarded search actually returned here, 362 artefacts and then 17, and the fact that each guard was installed by a wrong answer rather than chosen in advance.' },
  { theorem: 'siteswap average is the ball count', coverage: 'weaker',
    why: 'the averaging theorem holds for every period and every height; this row exhausts period ≤ 5 and heights ≤ 9, which is 5088 juggleable patterns and a compute budget rather than a limit. The citation proves it in general, so the row states less than the literature — and says so in its own boundary. What the row adds beyond the citation is the two-route agreement: the digit average against a simulation counting balls in flight, where the simulation had to be repaired twice before it agreed.' },
  { theorem: 'the first moment vanishes exactly at balance', coverage: 'covers',
    why: 'the citation is the row: Στ = 0 for parallel weights is Σ mᵢrᵢ = 0, which is the centre of mass over the pivot, and the pole\'s 2md² is the parallel-axis contribution with α = τ/I. The row\'s 29241-configuration check and its exact rational pole ratio are that textbook statics computed, not extended. No originator is credited because the search found none to credit — Archimedes\' lever is the same first moment, but the modern formulation is not attributable to him.' },
  // ── EXAMINED 2026-09-28: the fourteen rows the ISO word-boundary fix freed and the same-day searches
  // re-attributed. Judged against each row's own statement, which changed two verdicts a title would have got
  // wrong: the Chinese Remainder Theorem row verifies THREE moduli sets of a general isomorphism, and "exactly
  // two groups of order p²" verifies p = 3 alone — both `weaker`. Five are `partial`, and four of those are the
  // same shape: the search attributes the OBJECT (equimolar counterdiffusion; theorem dependency graphs and
  // their isolated nodes; knowledge-graph triple clustering) and returns nothing for the row's mechanism. That
  // split is the reason to search rather than to pattern-match — a citation for the graph would otherwise read
  // as coverage of the promotion rule built on it.
  { theorem: 'PSL(2,7) is simple and matches GL(3,2)', coverage: 'covers',
    why: 'the isomorphism is cited and the row cites it rather than claiming it — Brown’s note is written on exactly this question, and over 𝔽₂ the row’s GL(3,2) and the literature’s PSL(3,2) are one group. The 168 fractional-linear permutations with class multiset {1,21,24,24,42,56} matching GL(3,2), and zero normal candidates, are that cited isomorphism and simplicity computed at class level.' },
  { theorem: 'the exceptional triple A₅ ≅ PSL(2,5) ≅ PSL(2,4)', coverage: 'covers',
    why: 'PSL(2,4) ≅ PSL(2,5) ≅ A₅ is cited as an exceptional isomorphism; the row builds all three from three different fields and finds the single class multiset {1,12,12,15,20}, witnessing at class level what the citation states.' },
  { theorem: 'PSL(2,9) matches A₆', coverage: 'covers',
    why: 'PSL(2,9) ≅ A₆ is cited; the row builds the 360 permutations of P¹(𝔽₉) over 𝔽₃[i] and matches the sealed A₆ class multiset {1,40,40,45,72,72,90} exactly.' },
  { theorem: 'Petersen is the unique (3,5)-cage', coverage: 'covers',
    why: 'the uniqueness is cited plainly — the Petersen graph is THE (3,5)-cage, 10 vertices, 15 edges, the smallest cubic graph of girth 5 — and the row computes it completely for that parameter pair: Moore arithmetic forcing ≥ 10 vertices, then a WLOG-rooted exhaustion finding four girth-5 completions, every one isomorphic to Kneser K(5,2). Complete for the case it states, not a sample of it. The search found no originator for the uniqueness, so none is credited.' },
  { theorem: 'A₄ matches PSL(2,3)', coverage: 'covers',
    why: 'PSL(2,3) ≅ A₄ is cited with its own proof page; the row enumerates both groups raw at order 12 with identical class multiset {1,3,4,4}. Note the coincidence sits outside the simple-group literature because A₄ is not simple — it needed a query of its own.' },
  { theorem: 'A₈ matches GL(4,2)', coverage: 'covers',
    why: 'A₈ ≅ PSL(4,2) is cited, and over 𝔽₂ that is the row’s GL(4,2); the row builds both order-20160 groups raw and finds the identical 14-class multiset.' },
  { theorem: 'Chinese Remainder Theorem', coverage: 'weaker',
    why: 'the theorem holds for ANY pairwise-coprime moduli; the row constructs the solution via modular inverses and verifies reconstruction of every residue class for THREE moduli sets. Three instances of a general isomorphism ℤ/Π ≅ ∏ ℤ/mᵢ. And the name credits a nation over its authors: Sun Zi stated the special case (Sunzi Suanjing, 3rd–5th c. CE), Qin Jiushao gave the first full proof (1247), and Dickson coined the name in 1926.' },
  { theorem: 'exactly two groups of order p² (from order-p²-abelian)', coverage: 'weaker',
    why: 'the classification holds for EVERY prime p — exactly two groups of order p², ℤ/p² and ℤ/p × ℤ/p, both abelian. The row verifies non-isomorphism for p = 3 alone, compounding on its own proven order-p²-abelian result. One prime of an all-primes theorem.' },
  { theorem: 'Axioms become theorems', coverage: 'covers',
    why: 'the principle is standard foundations and is cited: the axiom/theorem distinction is a choice of starting point, not a property of a statement, so among equivalent principles any one may be taken as the axiom and the rest become provable theorems. The row’s four illustrations are each independently classical — NAND functional completeness reaching all 16 two-valued tables, commutativity of + by Peano recursion, Kepler’s laws from one force, the light postulate. Calling it "the crack law generalized to knowledge" is this corpus’s framing of a standard fact, not a separate claim.' },
  { theorem: 'Topology does not forbid counterdiffusion', coverage: 'partial',
    why: 'the PHENOMENON is prior art and cited: equimolar counterdiffusion has two species diffusing oppositely through one medium with equal and opposite molar fluxes at constant pressure and temperature. What the search did NOT return is any statement of a topological permission or obstruction for it, which is what the row’s title asserts. The transport physics is attributed; the topological framing is not, and a query for it came back empty rather than confirming.' },
  { theorem: 'close the crosslink gap by computing legitimate near-crosslinks — isolated theorems honestly stay', coverage: 'partial',
    why: 'the OBJECT is prior art with a published magnitude: theorem dependency graphs are a studied structure, and the Mathlib4 graph carries 43138 isolated nodes of 137046 — about 32 percent — so isolation is the documented normal state of such a graph rather than a defect peculiar to here. The search returned nothing on computing or PROMOTING legitimate near-crosslinks, so the row’s mechanism is the corpus expression and only the graph is attributed.' },
  { theorem: 'crosslink gap full total and why not auto-advance — 202 under, 81 promotable, 121 isolated', coverage: 'partial',
    why: 'same citation, same split: the dependency graph and its isolated nodes are prior art — 43138 of 137046 in Mathlib4, against this row’s 121 isolated — and the query returned nothing on an auto-advance criterion over such a graph. The counts and the refusal to auto-advance are the corpus’s own; the graph is not.' },
  { theorem: 'conservative auto-advance is the one-link-from-proven set — corrected to 16, not 63', coverage: 'partial',
    why: 'the graph and its isolation are attributed as above; the search found nothing stating a one-link-from-proven promotion rule. The criterion, and its correction from 63 to 16, are the corpus expression — which is worth recording precisely because a citation for the graph would otherwise read as coverage of the rule.' },
  { theorem: 'saving all experience on the way in trinities of theorems — clusters of tetrahedra moving around (su(2) trinity + sealing 4th = tetrad, 8 = merkaba, C₆ rotation)', coverage: 'partial',
    why: 'the TECHNIQUE it resembles is prior art: knowledge-graph triples are embedded and then clustered, and documents are represented as triple sets so that what shares a research object clusters together. The search returned nothing on grouping PROVEN THEOREMS into trinities, nor on a tetrahedral cluster geometry with a sealing fourth. The clustering of triples is attributed; the trinity-and-tetrad mechanism is not.' },
  // ── EXAMINED 2026-09-27, eighth batch — and with it EVERY attributed row that carried a citation from a real
  // search now carries a verdict. All 84 examined: 33 covers, 44 weaker, 7 partial. What remains unexamined is
  // the 274 attributed by PATTERN, where no query was ever run; those need searches, not judgements.
  //
  // THE SHARPEST ATTRIBUTION CASE IN THE LEDGER is here. "Burnside orbit-counting lemma" is NOT Burnside's:
  // Cauchy stated it in 1845, Frobenius proved it, and Burnside quoted it in his 1897 Theory of Groups of Finite
  // Order WITHOUT attribution, apparently believing it well known — and the name stuck to him. A title
  // commemorating an unattributed quotation is not-citing in the most literal form available. That makes eleven
  // titles in this registry naming a later author, with Chu (1303) for Vandermonde the largest gap at 469 years.
  //
  // THREE ROWS SHARE ONE CITATION THAT DISOWNS THEM. The DRCET-4 fail-closed-gate paper is cited for the
  // animation gate, the four-seal unsigned-code law and the computed stable tag — and the citation says in its
  // own words: different domain, same concept, cited rather than claimed. The concept is prior art; the 108 s
  // fractal clock, the 4-key content-addressed seal and the src-merkle release identity are the corpus's own.
  // Recording them `partial` is what stops a citation from reading as coverage it never claimed.
  { theorem: 'Burnside orbit-counting lemma (from orbit-stabilizer)', coverage: 'weaker',
    why: 'the lemma holds for every group action; the row verifies #orbits = (1/|G|)·Σ|Fix(g)| on S₄ and A₅. AND THE TITLE IS THE SHARPEST CASE IN THIS LEDGER: the citation states it is NOT Burnside’s. Cauchy (1845) stated it, Frobenius proved it, and Burnside quoted it in his 1897 Theory of Groups of Finite Order WITHOUT attribution, apparently believing it well known — and the name stuck to him. Correctly the Cauchy–Frobenius lemma. A title commemorating an unattributed quotation is not citing in the most literal sense available.' },
  { theorem: 'order-p² groups are abelian (from p-group center)', coverage: 'weaker',
    why: 'every group of order p² is abelian, for every prime p; the row verifies Z₄, V₄, Z₉ and Z₃×Z₃. Four groups of a general classification, and the row is explicit that it compounds on its own proven p-group centre theorem rather than re-deriving it.' },
  { theorem: 'Legendre three-square theorem', coverage: 'weaker',
    why: 'Legendre’s three-square theorem holds for every n and is formalised in the Archive of Formal Proofs; the row matches the brute three-square search against the 4^a(8b+7) exclusion for every n ≤ 500.' },
  { theorem: 'partition recurrence from the pentagonal theorem', coverage: 'weaker',
    why: 'Euler’s pentagonal number theorem gives the recurrence for all n, with signs and gaps set by the generalised pentagonal numbers; the row matches it against a brute partition DP for every n ≤ 60, reaching p(60) = 966467.' },
  { theorem: 'Möbius identity Σ_{d|n} μ(d) = [n=1]', coverage: 'weaker',
    why: 'Σ_{d|n} μ(d) = [n=1] holds for every n; the row verifies n ≤ 100. Worth keeping from the citation’s own candour: DLMF does not print the identity literally — it is 27.6.2 specialised to f ≡ 1 — so the citation is a specialisation of the source rather than a quotation of it.' },
  { theorem: 'primitive roots exist mod every prime', coverage: 'weaker',
    why: 'the row verifies that (ℤ/pℤ)* is cyclic with exactly φ(p−1) generators for every prime p ≤ 100. The literature is stronger twice over: Gauss (1801) proved existence for every prime — Euler introduced the notion — and the general criterion is that a primitive root exists mod n exactly for n = 1, 2, 4, p^k and 2p^k with p an odd prime.' },
  { theorem: 'Midy’s theorem on repeating decimals', coverage: 'weaker',
    why: 'Midy (1836) is cited for every prime p > 5 with even period, including the 1/7 example the row uses; the row verifies it in exact BigInt for every applicable p ≤ 100, riding ord_p(10) as the period.' },
  { theorem: 'the unit group ℤ[√D]* is infinite', coverage: 'weaker',
    why: 'the row verifies an infinite unit group for every non-square D ≤ 40, contrasting ℤ[i]’s four units and ℤ[ω]’s six. Dirichlet’s unit theorem is far stronger: the unit group of the ring of integers of ANY number field has rank r₁ + r₂ − 1, which is 1 for a real quadratic field and 0 for an imaginary one — so the row’s forty cases and its own contrast are both instances of one general rank formula.' },
  { theorem: 'anything without a dedicated animation may not pass the VitePress gates — fail-closed', coverage: 'partial',
    why: 'the citation (DRCET-4, doi:10.2139/ssrn.7334058) establishes the CONCEPT of a fail-closed evidence gate deciding when a numerical result may be released, and says so in its own words: different domain — risk computation, not a content-addressed code corpus — same concept, cited rather than claimed. What it does not cover is the row: that every page must carry a dedicated animation on a divisor rung of one 108 s fractal clock, period 108/d, recomputed and rejected by the gate. The concept is prior art; this mechanism is the corpus expression, and the citation is honest that it is not the same thing.' },
  { theorem: 'unsigned code cannot pass the gates — the four-seal fail-closed capstone security law', coverage: 'partial',
    why: 'the same DRCET-4 citation gives the fail-closed gate concept and explicitly marks itself a different domain. The row states the four-seal capstone: that unsigned or forged code cannot pass because the gate recomputes every atom’s 4-SEAL and fails closed, a valid seal being the 4-key content-address. Fail-closed gating is prior art; a 4-key content-addressed seal over a code corpus is not in the citation.' },
  { theorem: 'computationally tag stable releases — the gate-pass criterion, 4-key sealed, fail-closed', coverage: 'partial',
    why: 'the same DRCET-4 citation, the same honest note that the domain differs. The row states that a release is tagged STABLE by a COMPUTED criterion — the src merkle at a commit, so the same src yields the same release address and a stable tag is reproducible, tagged iff all gates pass. The concept of gating a release on evidence is cited; computing the release identity as a source merkle is the corpus expression.' },
  { theorem: 'a perpetuum mobile sourcing the void is refuted on the ledger — the inversion nets zero over a cycle', coverage: 'covers',
    why: 'the row’s substance is physics and the physics is cited: a perpetuum mobile is a closed cycle so ΔU = 0 by the first law, and net work from a single equilibrium reservoir is forbidden by the Kelvin statement — with the cited chapter (doi:10.4018/978-1-4666-2202-9.ch009) proving the Carnot bound without entropy maximisation. The citation notes the ledger FORMULATION is the corpus expression, which is presentation rather than a separate claim; what the row asserts about the world is entirely prior art, and it refutes rather than advances a claim.' },
  // ── EXAMINED 2026-09-27, seventh batch: ten more, all `weaker`, all bounded verifications — Kraft on six
  // length multisets, AM–GM to n ≤ 6, Cauchy–Schwarz to n ≤ 8, rearrangement to n ≤ 6, five geometric ratios,
  // Kummer for m,n ≤ 40, sums of two squares to n ≤ 1000, Gray code to n ≤ 12, four polynomials, three p-groups.
  //
  // FOUR MORE TITLES THAT UNDER-CREDIT, taking the tally in this registry to TEN. Kraft is a whole chain: Kraft
  // credits Redheffer, McMillan proved the uniquely-decodable case independently and credits Doob — and the row
  // states McMillan's half under Kraft's name. Cauchy–Schwarz drops BUNYAKOVSKY, whose integral form (1859)
  // predates Schwarz (1888). Fermat's two-squares theorem was STATED by Fermat and first PROVED by Euler. And the
  // geometric series' finite form is EUCLID IX.35. With Chu (1303) for Vandermonde, Borchardt for Cayley,
  // de Polignac for Legendre, Cauchy–Frobenius for Burnside, Gregory and Madhava for Leibniz, and Napoleon's
  // undocumented attribution, the pattern is no longer incidental: the registry takes the common name, and the
  // common name is the later and more famous author. Not citing is the violation; this is where it happens by
  // default rather than by decision.
  { theorem: 'Kraft inequality for prefix codes', coverage: 'weaker',
    why: 'the inequality holds for every length multiset; the row verifies both directions by greedy prefix-free assignment on six of them. THE CITATION IS A CHAIN OF CREDIT: Kraft (1949) published it for prefix codes and himself attributes the underlying analysis to Raymond Redheffer; McMillan (1956) proved it independently for ALL uniquely decodable codes and credits the prefix version to a spoken observation by Joseph Doob in 1955. The row states the uniquely-decodable budget, which is McMillan’s half, under Kraft’s name alone.' },
  { theorem: 'AM-GM inequality', coverage: 'weaker',
    why: 'AM–GM holds for all positive reals at every n; the row verifies many tuples to n ≤ 6 with the equality case. The citation gives the first written proof as Cauchy (1821, Cours d’Analyse) by forward–backward induction — the argument now called Cauchy induction — so the general result the row samples is Cauchy’s.' },
  { theorem: 'Cauchy-Schwarz inequality', coverage: 'weaker',
    why: 'the inequality holds for all sequences; the row verifies many pairs to n ≤ 8 plus the proportional equality case. THE COMMON NAME DROPS A CONTRIBUTOR: Cauchy (1821) published it for sums, and Bunyakovsky (1859) and Schwarz (1888) published the integral form independently — the fuller Cauchy–Bunyakovsky–Schwarz is standard in the Russian and much of the European literature.' },
  { theorem: 'rearrangement inequality', coverage: 'weaker',
    why: 'Hardy, Littlewood and Pólya (1929) is cited for the general statement — a sum of products maximised when both sequences are similarly ordered, minimised when oppositely ordered. The row exhausts permutations to n ≤ 6.' },
  { theorem: 'geometric series closed form', coverage: 'weaker',
    why: 'the closed form holds for every ratio and the infinite form for every |r| < 1; the row verifies five ratios including a negative one. The citation places the FINITE form in Euclid IX.35, so the result is ancient and the row’s five cases are a sample of it.' },
  { theorem: 'Kummer carry theorem', coverage: 'weaker',
    why: 'Kummer (1852) is cited for every prime and every binomial; the row matches Legendre’s formula against a direct carry count for all m, n ≤ 40 and p ∈ {2,3,5,7}. The citation notes it directly REFINES the Legendre formula in the row beside it — which this ledger has also recorded as de Polignac’s — so the two are one result at two strengths.' },
  { theorem: 'sum of two squares criterion (general n)', coverage: 'weaker',
    why: 'the criterion holds for every n; the row checks both directions against direct search for all n ≤ 1000. The citation carries an attribution worth keeping: the prime case was STATED by Fermat and first PROVED by Euler, and the general-n criterion follows from the prime case with multiplicativity. Calling it Fermat’s Christmas theorem credits the man who stated it, not the one who proved it.' },
  { theorem: 'reflected Gray code single-bit', coverage: 'weaker',
    why: 'Frank Gray’s patent (filed 1947, granted 1953) is cited for the reflected binary code and its single-bit property at every n; the row verifies g(i) = i XOR (i>>1) is a permutation with the cyclic single-bit property for all n ≤ 12.' },
  { theorem: 'rational root theorem', coverage: 'weaker',
    why: 'the theorem bounds the rational roots of every integer polynomial; the row verifies it by finding the actual rational roots of four. Four polynomials of a universal sieve.' },
  { theorem: 'p-group nontrivial center (from class equation)', coverage: 'weaker',
    why: 'every nontrivial p-group has a nontrivial centre, for all p and all such groups; the row derives p | |Z| from the class equation and verifies it on Q₈, Z₈ and D₄. Three groups, and the row is explicit that it compounds on its own proven class equation rather than re-deriving it.' },
  // ── EXAMINED 2026-09-27, sixth batch: ALL TEN are `weaker`, every one a bounded verification of a theorem
  // the literature proves in general — de Bruijn to n ≤ 6, Chu–Vandermonde for m,n ≤ 12, the hockey stick for
  // r ≤ 10 and n ≤ 20, orbit–stabiliser on two groups, Heron for integer sides ≤ 20, Bézout for pairs ≤ 60,
  // Euclid's lemma to 50, Legendre to n ≤ 60, Ceva on ~300 triangles, Menelaus on ~290. This region of the
  // registry IS that shape, and the rows say so themselves.
  //
  // THE TITLES ARE A PATTERN NOW, AND THE CITATIONS ARE COUNTING IT. Chu–Vandermonde appears in Chu Shih-chieh's
  // Precious Mirror of the Four Elements in 1303 and was republished by Vandermonde in 1772 — the title under-
  // credits by 469 YEARS. Legendre's formula is also de Polignac's. With Borchardt for Cayley, Cauchy–Frobenius
  // for Burnside, Gregory and Madhava for Leibniz, and Napoleon's traditional-not-documented attribution, that is
  // six titles in this registry naming the later and more famous author. Not citing is the violation, and the
  // common name is where it happens by default rather than by decision.
  { theorem: 'De Bruijn sequence exact-window', coverage: 'weaker',
    why: 'the citation defines B(k,n) for every n and gives the Eulerian-circuit construction in the de Bruijn graph; the row constructs and window-verifies n ≤ 6. Six orders of a general construction.' },
  { theorem: 'Vandermonde binomial identity', coverage: 'weaker',
    why: 'the row verifies Σ_k C(m,k)C(n,p−k) = C(m+n,p) for all m, n ≤ 12 and every p, where the identity holds generally. AND THE TITLE UNDERSTATES BY 469 YEARS: the citation records it as properly CHU–Vandermonde — it appears in Chu Shih-chieh, The Precious Mirror of the Four Elements (1303), and was rediscovered and published by Alexandre-Théophile Vandermonde in 1772. Naming it for the rediscoverer alone drops the first author by four centuries.' },
  { theorem: 'hockey-stick identity', coverage: 'weaker',
    why: 'the diagonal sum Σ_{i=r}^{n} C(i,r) = C(n+1,r+1) is classical for all r and n; the row checks r ≤ 10 and n ≤ 20. A bounded window on a standard identity.' },
  { theorem: 'orbit-stabilizer theorem', coverage: 'weaker',
    why: 'the orbit–stabiliser theorem holds for every group action; the row confirms |orbit|·|stab| = |G| for S₄ and A₄. Two actions of a universal counting identity — and, as the citation notes, the identity from which the Cauchy–Frobenius lemma already in this ledger is proved.' },
  { theorem: 'Heron formula vs coordinate area', coverage: 'weaker',
    why: 'Heron’s formula holds for every triangle; the row matches it against the shoelace area for every INTEGER triangle with sides ≤ 20, and exhibits Heronian cases such as (3,4,5) → 6. A bounded family of a general result.' },
  { theorem: 'Bézout identity via extended Euclid', coverage: 'weaker',
    why: 'Bézout’s identity holds for all integers and the extended Euclidean algorithm computes the coefficients in general; the row produces (x,y) for every pair a, b ≤ 60. Sixty-one squared cases of an unbounded theorem.' },
  { theorem: 'Euclid lemma p | ab ⇒ p | a or p | b', coverage: 'weaker',
    why: 'Euclid’s lemma holds for every prime and every product; the row checks all a, b ≤ 50 against every prime p ≤ 50. Worth keeping from the citation: the modern proof runs through Bézout’s identity, which was unknown in Euclid’s time — so the row beside this one in the ledger is the tool its own standard proof now uses.' },
  { theorem: 'Legendre prime-power formula for n!', coverage: 'weaker',
    why: 'Legendre’s formula Σ⌊n/p^k⌋ gives the p-adic valuation of n! for all n and p; the row matches direct factorisation for n ≤ 60. The citation also sharpens the name: it is ALSO known as de Polignac’s formula, which the ledger counts as its third attribution sharper than the common name, after Borchardt for Cayley and Cauchy–Frobenius for Burnside.' },
  { theorem: 'Ceva theorem (concurrent cevians)', coverage: 'weaker',
    why: 'Ceva’s condition is necessary and sufficient for every triangle; the row confirms the product of side-ratios at 1 across ~300 triangles sampled by independent irrational rotations, to 1e-6. Three hundred configurations of a general theorem.' },
  { theorem: 'Menelaus theorem (transversal)', coverage: 'weaker',
    why: 'Menelaus holds for every transversal; the row confirms it across ~290 configurations as the collinear dual of Ceva. The citation adds the history the pairing rests on: Menelaus (70–130) was little known until Ceva rediscovered the result in the seventeenth century, so the two rows sitting beside each other here are historically linked and not merely formally dual.' },
  // ── EXAMINED 2026-09-27, fifth batch, and it is almost one shape: EIGHT of ten are classical theorems
  // verified on finitely many instances — Pick on three polygons, Lucas for four primes to n ≤ 40, Ptolemy on
  // 200 configurations, Napoleon on ~200 triangles, Viviani on 300 points, Kirchhoff on three graphs, Cauchy on
  // four groups, the Catalan bijections to n = 8. Every one of those rows says so in its own statement, so the
  // ledger is not catching them out; recording `weaker` keeps the direction of the gap visible.
  //
  // TWO ATTRIBUTION FINDINGS, both from the citations' own text, both in the direction that matters here:
  // the Napoleon attribution is TRADITIONAL rather than documented, and the π series is GREGORY–Leibniz, due to
  // James Gregory before Leibniz and to Madhava of Sangamagrama earlier still. A row titled "Leibniz and Wallis"
  // drops two prior authors. Titles are where not-citing happens quietly, so both are written into the verdicts.
  { theorem: 'Pick’s theorem Area = I + B/2 − 1', coverage: 'weaker',
    why: 'Pick (1899) is cited for every simple lattice polygon; the row matches shoelace area plus boundary count against a direct interior count on a rectangle, a triangle and an L-shape. Three shapes of an all-polygons theorem — the same question, settled more strongly in the literature.' },
  { theorem: 'Lucas theorem for binomials mod p', coverage: 'weaker',
    why: 'Lucas (1878) is cited for every prime p; the row verifies the digit-product form for p ∈ {2,3,5,7} and all n ≤ 40 by direct Pascal reduction. A finite window on a proven theorem, with the Mštrović survey cited for the generalisations besides.' },
  { theorem: 'Ptolemy cyclic-quadrilateral identity', coverage: 'weaker',
    why: 'Ptolemy is cited for all cyclic quadrilaterals; the row verifies AC·BD = AB·CD + BC·AD on 200 golden-ratio configurations of four points on the unit circle. The row says "cited for all cyclic quadrilaterals" itself, so the direction of the gap is already in its statement.' },
  { theorem: 'Napoleon triangle theorem', coverage: 'weaker',
    why: 'the configuration is cited and the row confirms it on ~200 non-degenerate triangles, where the literature has it for every triangle. Worth carrying from the citation besides: the attribution to Napoleon Bonaparte is one the literature treats as TRADITIONAL rather than documented. Citing "Napoleon’s theorem" names a tradition, not an established author — recorded here so the row’s title is not read as a documented credit.' },
  { theorem: 'Viviani constant distance sum', coverage: 'weaker',
    why: 'Viviani is cited for any interior point of an equilateral triangle; the row confirms the constant distance sum √3/2 across 300 interior points. Three hundred instances of a theorem proved for all of them.' },
  { theorem: 'Matrix-Tree theorem (Kirchhoff)', coverage: 'weaker',
    why: 'Kirchhoff (1847) is cited for any cofactor of the Laplacian counting spanning trees of any graph; the row checks K₄ → 16, C₅ → 5, K₃,₃ → 81 against direct enumeration. Three graphs of an all-graphs theorem. The citation also notes what the ledger should carry: Kirchhoff GENERALISES the n^(n−2) formula that this ledger now attributes to Borchardt (1860), so these two rows are one result at two strengths.' },
  { theorem: 'Cauchy theorem on permutation groups', coverage: 'weaker',
    why: 'Cauchy (1845) is cited for every finite group and every prime dividing its order; the row computes element orders from the closure for S₃, A₄, S₄ and A₅. Four groups of a universal theorem.' },
  { theorem: 'Leibniz and Wallis π series', coverage: 'covers',
    why: 'both results are cited and both are what the row states: Wallis (1656, Arithmetica Infinitorum) for the product π/2 = ∏ 4n²/(4n²−1), and the alternating series for π/4. THE ROW’S TITLE UNDER-CREDITS: the citation records the series as the GREGORY–Leibniz series, due to James Gregory before Leibniz and known earlier still to Madhava of Sangamagrama. Naming it "Leibniz" drops two prior authors, which is the quiet direction of not citing — so it is written here rather than left in the title.' },
  { theorem: '561 is the smallest Carmichael number', coverage: 'covers',
    why: 'the citation is the row exactly: 561 = 3×11×17 is the smallest Carmichael number, composite yet passing the Fermat test to every coprime base, characterised by Korselt’s criterion — squarefree, odd, and (p−1) dividing (n−1) for every prime factor. The row’s full sweep establishes the minimality the citation states.' },
  { theorem: 'Catalan bijection Dyck = trees = formula', coverage: 'weaker',
    why: 'the citation gives the standard bijections among Dyck paths, binary trees and plane trees, all counted by the Catalan numbers for every n, with preorder traversal as the plane-tree correspondence. The row observes the three counts agreeing on 1,1,2,5,14,42,132,429,1430 for n ≤ 8 — nine terms of bijections proved in general.' },
  // ── EXAMINED 2026-09-27, fourth batch. Eight clean, and the two that are not sharpen the distinction this
  // pass keeps running into. A₆ is simple is `covers` even though the citation proves A_n simple for ALL n ≥ 5:
  // the row asks about A₆ and answers it completely, and a citation covering further OBJECTS is not the row
  // understating itself. Σ_{d|n} φ(d) = n to 1000 is `weaker` because there the literature answers the SAME
  // question more strongly — all n, not a thousand of them. The test is whether the citation says more about
  // the row's own question, not whether it says more in total.
  { theorem: 'A₆ is simple', coverage: 'covers',
    why: 'the citation establishes that A_n is simple for every n ≥ 5 — Galois for A₅, Jordan in general — so A₆ is simple. The row asks about A₆ and answers it completely: all 360 even permutations, classes {1,40,40,45,72,72,90}, no class union containing the identity summing to a proper divisor of 360. The citation covering further groups is not the row understating itself; the question the row asks is fully answered.' },
  { theorem: 'Σ_{d|n} φ(d) = n to 1000', coverage: 'weaker',
    why: 'the row verifies Σ_{d|n} φ(d) = n for every n ≤ 1000 and says Gauss is cited for all n. Gauss (Disquisitiones, 1801) proves it for all n by partitioning ℤ/n by element order, so the row is a bounded window on a settled identity — the same question, answered more strongly in the literature.' },
  { theorem: 'exactly 12 pentominoes', coverage: 'covers',
    why: 'Golomb (1954, and Polyominoes 1965) is cited for exactly the three counts the row computes: 12 free pentominoes, 18 one-sided, 63 fixed. The row’s growth enumeration with canonicalisation over the square’s dihedral symmetries reproduces the cited triple.' },
  { theorem: 'R(3,4) = 9', coverage: 'covers',
    why: 'Greenwood & Gleason (1955) established R(3,4) = 9, which is the row exactly. The row’s two directions — backtracking K₉ to find no colouring avoiding red K₃ and blue K₄, and the distance-{1,4} circulant on K₈ avoiding both — are the lower and upper halves of that cited value.' },
  { theorem: 'no non-abelian simple group of order < 60', coverage: 'covers',
    why: 'the citation states that 60 is the least order of a non-abelian simple group and A₅ the unique one of that order. The row kills every order 2..59 by a computed rule and shows 60 escaping them all, which is that classical Sylow-counting result carried out rather than quoted.' },
  { theorem: 'Königsberg has no Euler walk', coverage: 'covers',
    why: 'Euler (1736), the founding paper of graph theory, is cited: more than two land areas of odd degree makes the walk impossible. The row computes the degrees 3,3,3,5 — four odd where two are allowed — which is exactly the cited criterion applied to the original bridges.' },
  { theorem: 'Lo Shu is the unique 3×3 magic square', coverage: 'covers',
    why: 'the citation gives the Lo Shu as the unique normal 3×3 magic square up to the eight symmetries of the square, with lines summing to 15. The row enumerates all 362880 grids, finds exactly 8 magic forming one dihedral orbit with centre 5 — the cited uniqueness, exhausted rather than asserted.' },
  { theorem: 'commutativity independent of group axioms', coverage: 'covers',
    why: 'the citation states that commutativity is an axiom separate from closure, associativity, identity and inverses, that those four do not entail it, and that the smallest witness is the non-abelian group of order 6, S₃ ≅ D₃ — and it says the row is stating an independence result rather than a theorem of group theory, which is the row’s own framing. S₃ passing the full axiom check while refusing to commute is that witness verified.' },
  { theorem: 'ideal gas law non-universal (chemistry)', coverage: 'partial',
    why: 'the citation establishes that real gases deviate from PV = nRT, that Z = PV/RT equals 1 only in the ideal limit, and that van der Waals (1873) introduced a for attraction and b for molecular volume. What it does NOT contain is the row’s actual content: that the van der Waals equation forces a critical compressibility Z_c = 3/8 for EVERY such gas, independent of a and b — a single computed constant standing against the ideal law’s Z = 1 everywhere. Z_c = 3/8 is itself standard van der Waals theory, so this is very likely prior art; the recorded citation covers the deviation in general and not the universal constant the row computes.' },
  { theorem: 'Schur number S(2) = 4', coverage: 'covers',
    why: 'Schur (1916, some sources 1917) is cited for S(2) = 4, with 1..4 splitting into two sum-free sets and 1..5 not. The row exhausts both directions — a sum-free 2-colouring of {1..4} exists, none of {1..5} — which is exactly the cited value from both sides.' },
  // ── EXAMINED 2026-09-27, third batch. Ten more, eight clean. Two are bounded witnesses again, and one of
  // those carries an attribution nuance worth moving out of a title and into the record: the citation for
  // n^(n−2) labelled trees says the result is BORCHARDT's (1860), extended by Cayley (1889) — so the row's own
  // name, "Cayley n^(n−2)", under-credits the first author. Not citing is the violation, and a title is where
  // that quietly happens.
  { theorem: 'Graeco-Latin at 3,4,5 never 2', coverage: 'weaker',
    why: 'the row verifies orthogonal pairs cell-by-cell at n = 3, 4, 5 and exhausts order 2 to find none. The citation carries the whole classification: Euler (1782) conjectured no Graeco-Latin square of order 4k+2, Tarry (1900) settled order 6 by exhaustion, and Bose, Shrikhande & Parker (1960) proved they exist at every other order — so 2 and 6 are the only exceptions. Four verified cases of a complete theorem.' },
  { theorem: 'exactly 3 regular tilings', coverage: 'covers',
    why: 'the citation states that the triangular, square and hexagonal tilings are the only regular tilings of the Euclidean plane. The row reaches exactly those three as the equality case (p−2)(q−2) = 4 of its Platonic sweep, which is the planar boundary of the same classical classification.' },
  { theorem: 'no simple group of order 30', coverage: 'covers',
    why: 'the citation is the row’s own argument: Sylow counting forces a normal subgroup at order 30, an instance of no non-abelian simple group having order below 60. The row’s n₅ ∈ {1,6} and n₃ ∈ {1,10}, with both maximal needing 44 > 29 elements, is that count carried out.' },
  { theorem: 'Q₈ smallest Hamiltonian group', coverage: 'covers',
    why: 'Dedekind (1897) and Baer are cited for the structure of Hamiltonian groups — every one is Q₈ × B × D — and for Q₈ of order 8 being the smallest, the only non-abelian Dedekind group of its order. The row’s six normal subgroups with ij ≠ ji, plus exhaustion down the smaller orders, verifies precisely that minimality.' },
  { theorem: 'Petersen graph non-Hamiltonian', coverage: 'covers',
    why: 'Petersen (1898) is cited and the graph is non-Hamiltonian, which is the row’s claim exactly. The citation’s further note — that deleting any vertex makes it Hamiltonian, so it is the smallest hypohamiltonian graph — is context around the cited fact rather than something the row understates.' },
  { theorem: 'the Sothic cycle meshes the Egyptian civil year exactly — 1461 civil = 1460 Julian', coverage: 'covers',
    why: 'the citation gives the Sothic cycle as 1461 Egyptian civil years of 365 days equal to 1460 Julian years, realigning with the heliacal rising of Sirius, described by Censorinus (238 CE) — which is the row. The 533 265 days is 1461 × 365 arithmetic, and the 12·30 + 5 epagomenal structure of the vague year is the standard Egyptian calendar. The 4241 BC long chronology stays flagged in the row, not carried by the citation.' },
  { theorem: 'the Maya long count is positional base-20 with a true zero — 13 baktun = 1 872 000 days', coverage: 'covers',
    why: 'the citation establishes the Long Count as positional base-20 with a true zero, notes the tun of 360 days breaking strict base-20, and gives one baktun as 144 000 days and 13 baktun as 1 872 000. The row states the same place structure and the same total, and flags the 2012 reading rather than asserting it.' },
  { theorem: 'Sumer counts in base-60 — 3661 is 1:01:01 exactly', coverage: 'covers',
    why: 'the citation gives sexagesimal counting from the Sumerians of the 3rd millennium BC, its survival in time and angle measure, and 3661 = 1·3600 + 1·60 + 1 exactly — the row’s [1,1,1]. It also gives the row’s framing: the many divisors are the usual explanation for the base, and 60 has twelve of them. Sitchin-class readings stay flagged in the row.' },
  { theorem: 'birthday threshold = 23', coverage: 'covers',
    why: 'the citation states that 23 people are where a shared birthday first exceeds one half, at about 50.7 percent, with von Mises (1939) and Feller. The row’s direct product — 0.5243 all-distinct at 22, 0.4927 at 23 — locates that crossing exactly, which is the cited fact computed.' },
  { theorem: 'Cayley n^(n−2) to n = 7', coverage: 'weaker',
    why: 'the row exhausts edge subsets with union-find to 1,1,3,16,125,1296,16807, verifying n^(n−2) up to n = 7 independently of the Prüfer bijection; the literature proves it for all n, with proofs by Prüfer, Joyal and Kirchhoff’s matrix-tree theorem. Worth carrying from the citation besides: the formula is due to BORCHARDT (1860) and was extended by Cayley (1889), so the row’s own name for it under-credits the first attribution — a citation nuance, recorded here rather than left in the title.' },
  // ── EXAMINED 2026-09-27, second batch. Ten more of the 84. A pattern this batch that the first did not
  // have: FIVE are bounded witnesses — n = 1..6, or n ≤ 32, of an identity the literature proves for all n —
  // which is `weaker` by the ledger's own definition, the row stating less than the citation establishes. That
  // is not a defect and each row says so itself; recording it keeps the direction of the gap visible, because
  // under-crediting is the error the `weaker` bucket exists to name. One is `partial` for a reason worth
  // keeping: its citation argues the row is general graph theory misread by a vocabulary heuristic, and that is
  // true of the row's TITLE while its STATEMENT is about this registry's own wave sequence.
  { theorem: 'Fano unique, |Aut| = 168', coverage: 'covers',
    why: 'the citation gives Aut(Fano) ≅ PGL(3,2) ≅ PSL(2,7) of order 168 as classical finite geometry, and the uniqueness of S(2,3,7) with it. The row’s two routes — 30 labelled systems backtracked, |GL₃(𝔽₂)| = 168 brute-forced, and 7!/30 = 168 — are orbit–stabiliser applied to that cited group, computed rather than added.' },
  { theorem: 'no projective plane of order 6', coverage: 'covers',
    why: 'the row separates its own arithmetic from the cited theorem in its own words: it computes 6 ≡ 2 (mod 4) and that 6 is not a sum of two squares, then cites Bruck–Ryser (1949) to complete the impossibility, with Tarry (1900) for the 36 officers. The citation is exactly the step the row says it is taking from the literature.' },
  { theorem: 'two groups of order 168', coverage: 'covers',
    why: 'the citation establishes PSL(2,7) ≅ GL(3,2) of order 168, the unique simple group of that order, Klein 1878/79 — and states the row’s own framing back to it: two PRESENTATIONS agreeing in order, not two isomorphism classes. The computed 7(7²−1)/2 = 168 matching the brute-forced order is that isomorphism’s consequence.' },
  { theorem: 'R(3,3,3) ≤ 17', coverage: 'weaker',
    why: 'the row states R(3,3,3) ≤ 17, derived as 3(R(3,3)−1)+2 from its own proven R(3,3) = 6. Greenwood & Gleason (1955) — the cited paper — establishes EQUALITY, R(3,3,3) = 17. The row quotes as a bound what the literature settles exactly, so it under-credits the citation rather than over-credits it; the row is true and the literature is stronger.' },
  { theorem: 'Hankel–Catalan determinants = 1', coverage: 'weaker',
    why: 'the row verifies det[C_{i+j}] = 1 for n = 1..6 in exact BigInt and calls itself a bounded witness. The citation establishes the Catalan Hankel determinant as 1 for ALL n, with three independent classical proofs (Lindström–Gessel–Viennot over non-intersecting lattice paths, orthogonal polynomials and continued fractions, LU decomposition). Six exact cases of a proven general identity state less than the literature, which the row says plainly.' },
  { theorem: 'Ramanujan 691 congruence', coverage: 'weaker',
    why: 'the row checks τ(n) ≡ σ₁₁(n) (mod 691) for n = 1..6, noting σ₁₁(2) − τ(2) = 2073 = 3·691. Ramanujan (1916) proved the congruence for all n, equivalently Δ ≡ E₁₂ (mod 691), with 691 dividing the numerator of B₁₂. A bounded witness of a fully proven congruence.' },
  { theorem: 'Catalan parity = Mersenne', coverage: 'weaker',
    why: 'the row computes {n ≤ 32 : C_n odd} = {0,1,3,7,15,31} = {2^k − 1}. The citation establishes it for all n and gives the bijective proof — an involution on binary trees whose only fixed points are the complete trees, which exist precisely at n = 2^k − 1 (Koshy; OEIS A007013). The row is a finite window on a settled theorem, and says so.' },
  { theorem: 'Motzkin Hankel determinants = 1', coverage: 'weaker',
    why: 'det[M_{i+j}] = 1 verified for n = 1..6 against a citation that establishes the Motzkin Hankel determinant for all n by the same classical methods as the Catalan case. The row’s own point is that the method transfers to a second family; the transfer is in the literature, the six cases are the witness.' },
  { theorem: 'reuse graph acyclic', coverage: 'partial',
    why: 'the citation establishes the graph-theoretic fact — a digraph is acyclic exactly when a topological order exists, Kahn (1962) and the depth-first formulation — and argues that a vocabulary heuristic misreads this row as being about this repository. That is true of the row’s TITLE. Its STATEMENT is not: it says every wave after the first consumes only strictly earlier waves and the chain length equals the wave count, which is a property of THIS registry’s own wave sequence. General acyclicity is prior art; that this corpus’s reuse graph has it is a fact about this tree, and no literature restates it. The citation covers the theorem the row applies, not the claim the row makes.' },
  { theorem: 'A₅ is simple', coverage: 'covers',
    why: 'Galois (1832, published 1846) is cited for the simplicity of A₅ and for the unsolvability of the general quintic that follows. The row’s route — all 60 even permutations enumerated, conjugacy classes {1,12,12,15,20}, no union containing the identity summing to a proper divisor of 60 — is the standard class-equation proof of that cited theorem.' },
  // ── EXAMINED 2026-09-27: twelve rows that already carried a recorded citation and lacked only the verdict.
  // prior-art.coverage-unexamined stood at 358 of 635 attributed rows. Split: 84 of those already had a
  // citation from a real search and needed only a judgement against the row; the other 274 were attributed by
  // PATTERN — an eponym in the row text, no query ever run — and need searches, not verdicts. These twelve are
  // from the 84. Each was judged against the row's own `states`, not its title, and that changed two of them:
  // "ζ(−1) = −1/12" and "superstring D = 10 twice" read as textbook facts by title and as narrower, different
  // derivations in their statements, which the recorded citations do not reach. Both are `partial`.
  { theorem: 'hitting a prime is the inversion point — ℤ/pℤ is a field, inversion becomes total', coverage: 'covers',
    why: 'the citation is the row: a residue inverts exactly when gcd(a, n) = 1, so at a prime every nonzero class inverts and ℤ/pℤ is a field, while at n = pq neither factor inverts. Fermat\'s little theorem giving x⁻¹ = x^(p−2) as one power map, and the 2..16 scan showing the invertible fraction reaching 1 exactly at the primes, are that same standard fact computed — not an addition to it.' },
  { theorem: 'GHZ–Mermin', coverage: 'covers',
    why: 'the row states the GHZ parity argument breaks local realism without inequalities, and that is precisely what the citation establishes — Mermin sharpened GHZ into an all-versus-nothing contradiction on a single run rather than a statistical inequality violation.' },
  { theorem: 'unit group (ℤ/9)*', coverage: 'covers',
    why: 'the citation gives the unit group of ℤ/9ℤ as {1,2,4,5,7,8}, cyclic of order 6. The row’s specific pairing — (2,5) and (4,7) nontrivial, {1,8} self-inverse, {3,6,9,0} non-units — follows immediately by 2·5 = 4·7 = 8·8 ≡ 1 (mod 9), which is reading that group, not extending it.' },
  { theorem: 'non-integer dimension', coverage: 'covers',
    why: 'the row computes similarity dimension log N / log r for Koch (1.26186) and Sierpiński (1.58496); the citation establishes that Hausdorff dimension need not be an integer and gives Koch as log 4 / log 3. For self-similar sets the two dimensions coincide, so both values are the cited fact. The citation’s own caution is worth carrying: the Mandelbrot BOUNDARY has Hausdorff dimension exactly 2, so fractal does not entail non-integer.' },
  { theorem: 'AB/BA shared spectrum', coverage: 'covers',
    why: 'Sylvester’s identity det(I+AB) = det(I+BA) is cited, and with it that AB and BA share nonzero eigenvalues with multiplicity — which is the content of the row’s p_AB(λ) = λ·p_BA(λ) in all coefficients. Faddeev–LeVerrier is the method of computing those coefficients, not a separate claim.' },
  { theorem: 'Catalan heptagon', coverage: 'covers',
    why: 'the citation states both halves of the row: Euler (1751) computed 42 triangulations of the heptagon, and Segner (1758) gave the convolution recurrence that produces 1,1,2,5,14,42.' },
  { theorem: 'three cubes of 42', coverage: 'covers',
    why: 'the row carries the exact three-cube decomposition of 42 and names Booker–Sutherland 2019, which is the citation. The BigInt arithmetic verifies a published solution; it does not claim it.' },
  { theorem: 'ζ(−1) = −1/12', coverage: 'partial',
    why: 'the citation establishes ζ(−1) = −1/12 as a value of Riemann’s analytic continuation, and rightly separates it from a sum of the naturals. But the ROW states something narrower and different: that the Abel partials of the Dirichlet eta function match x/(1+x)² pointwise, that η(−1) = 1/4, and that the eta relation divides by −3 to reach −1/12, with the string normal-ordering a = (D−2)/24 falling out as exact rationals. That eta route is not what the citation covers. The general fact is prior art; whether this particular derivation is, is the next query rather than an assumption either way.' },
  { theorem: 'bosonic critical D = 26', coverage: 'covers',
    why: 'the row derives D − 2 = 24 from the massless level-1 vector and notes the level-0 tachyon M²α′ = −1; the citation gives the critical dimension 26 from exactly that light-cone/conformal-anomaly counting in standard bosonic string theory. The tachyon is the same textbook spectrum, stated openly rather than hidden.' },
  { theorem: 'superstring D = 10 twice', coverage: 'partial',
    why: 'the citation derives d = 10 from the ghost central-charge balance (3/2)d − 26 + 11 = 0, which is one of the two routes the row names. What it does NOT cover is the row’s actual claim: that the NS zero-point condition (D−2)/16 = 1/2 gives the same dimension, so that TWO independent routes agree. The NS intercept argument is itself textbook, so this is very likely prior art too — but the recorded citation does not contain it, and the row is attributed on a citation that covers half of what it says.' },
  { theorem: 'exactly 6 regular 4-polytopes', coverage: 'covers',
    why: 'Schläfli’s 1852 classification is cited and lists exactly the six the row enumerates. The row’s route — Platonic cells with vertex figures under sin(π/p)sin(π/r) > cos(π/q) — is Schläfli’s own criterion, so the enumeration is the cited theorem carried out.' },
  { theorem: 'Ramsey R(3,3) = 6', coverage: 'covers',
    why: 'Greenwood & Gleason (1955) is cited for R(3,3) = 6. The row’s exhaustion of all 32768 two-colourings of K₆, and the K₅ pentagon/pentagram colouring with no monochromatic triangle, verify both halves of that published value.' },
  // Two rows moved INTO `attributed` by the 2026-09-21 Cover pass, so their coverage is recorded here
  // rather than left as an unexamined attribution — the instrument must pay for looking, not only for
  // finding fault.
  { theorem: 'PG(3,2) has 240 parallelisms', coverage: 'partial',
    why: 'the citation establishes that parallelisms of PG(3,2) are a studied object with a classical theory — spreads, rotational and oriented parallelisms. The COUNT 240 is the corpus row and the paper found does not state it; whether 240 appears in the older literature on PG(3,2) parallelisms is the next query, not an assumption.' },
  { theorem: 'VitePress search is fused to the private BM25 engine — one shared corpus', coverage: 'partial',
    why: 'BM25 is cited as the ranking function and is fully prior art — Robertson and Sparck Jones, and the BM25-AH variant the query returned. What the citation does NOT cover is the row claim: fusing that engine to the VitePress index so one corpus serves both. The engine is attributed; the fusion is the corpus expression.' },
  { theorem: 'Frobenius number of (6,9,20) is 43', coverage: 'partial',
    why: 'the citation covers the Frobenius number as a concept; the VALUE 43 was computed here and appears in no source found. If the specific triple is unpublished, the row states a small original computation rather than a cited fact.' },
  { theorem: 'class equation on S₄ and A₅', coverage: 'partial',
    why: 'the class equation is cited as a standard tool, but the two equations themselves were computed here after the search returned wrong arithmetic for both groups. The row states instances the citation does not supply.' },
  { theorem: 'prime splits in ℤ[ω] iff p ≡ 1 (mod 3)', coverage: 'partial',
    why: 'the row is STRICTER than the sources found, several of which fold ramification into splitting and say p = 3 or p = 1 (mod 3). The narrower statement is the correct one, so the row is more precise than what it is attributed to.' },
  { theorem: 'prime-order groups are cyclic (from Cauchy)', coverage: 'weaker',
    why: 'the row credits Cauchy theorem, and the result needs only LAGRANGE. Attributing to the heavier tool understates how elementary the row is — an under-claim about its own simplicity rather than about novelty.' },
  { theorem: 'Catalan conjecture 8 and 9 to 10⁶', coverage: 'weaker',
    why: 'the row asserts a verification to 10^6, and Mihailescu proved it UNCONDITIONALLY in 2002. The ledger is quoting a computational bound where a theorem exists — the corpus stating less than mathematics knows.' },

  // ── EXAMINED 2026-09-05, against the citations recorded for them the same day. Eight rows whose
  // attribution was assumed to cover them; four do, four do not.
  { theorem: 'K₅ and K₃,₃ non-planar', coverage: 'weaker',
    why: 'the row states the EULER-BOUND arithmetic — 10 > 3·5−6 and 9 > 2·6−4 — and is attributed to Kuratowski 1930. Kuratowski is the CONVERSE and far heavier: non-planarity of these two graphs follows from Euler’s polyhedron formula alone, which predates it by two centuries. Same defect as the Cauchy row below it: crediting the tool that settles the general classification for a fact that needs only the counting bound.' },
  { theorem: 'exactly 5 Platonic solids', coverage: 'partial',
    why: 'Euclid XIII proves the classification by CONSTRUCTION. The row states an inequality — (p−2)(q−2) < 4 has exactly five integer solutions — which Euclid nowhere writes. The conclusion is covered; the stated form is the angle-defect/Schläfli argument, and no search has been run for it.' },
  { theorem: 'exactly 2 groups of order 6', coverage: 'partial',
    why: 'the classification (ℤ₆ and S₃) is covered. The row ALSO states that there are 9408 reduced Latin squares of order 6, which is OEIS A000315 and prior art of its own — a second published fact riding on a citation that says nothing about it.' },
  { theorem: 'Steiner S(2,3,7)', coverage: 'partial',
    why: 'the Fano/Steiner citation covers the covering half — 7 lines {i,i+1,i+3} meeting the 21 pairs once each. It says nothing about the row’s second clause, that those lines close 7 so(3) triples inside so(7). That half is unattributed and unclaimed.' },
  { theorem: 'Hurwitz 7D cross product', coverage: 'partial',
    why: 'Eckmann/Hurwitz covers EXISTENCE in n = 3, 7 only. The row also states the exact Lagrange identity and that Jacobi FAILS (Malcev, not Lie); the failure of Jacobi is classical but the recorded citation does not state it, so that clause rests on nothing cited.' },

  // ── EXAMINED 2026-09-05 alongside the searches above. The simplicity is cited in every case; the
  // conjugacy-class data each row also states is NOT, and is not novel either.
  { theorem: 'PSL(2,8) is simple', coverage: 'partial',
    why: 'Jordan–Dickson entails the simplicity outright. The row ALSO states a computed conjugacy-class decomposition, which that theorem does not supply — and which is not a claim either, since the ATLAS of Finite Groups (Conway et al. 1985) tabulates it. A citation gap, not uncollected novelty.' },
  { theorem: 'PSL(2,11) is simple', coverage: 'partial',
    why: 'Jordan–Dickson entails the simplicity outright. The row ALSO states a computed conjugacy-class decomposition, which that theorem does not supply — and which is not a claim either, since the ATLAS of Finite Groups (Conway et al. 1985) tabulates it. A citation gap, not uncollected novelty.' },
  { theorem: 'PSL(2,13) is simple', coverage: 'partial',
    why: 'Jordan–Dickson entails the simplicity outright. The row ALSO states a computed conjugacy-class decomposition, which that theorem does not supply — and which is not a claim either, since the ATLAS of Finite Groups (Conway et al. 1985) tabulates it. A citation gap, not uncollected novelty.' },
  { theorem: 'PSL(2,16) is simple', coverage: 'partial',
    why: 'Jordan–Dickson entails the simplicity outright. The row ALSO states a computed conjugacy-class decomposition, which that theorem does not supply — and which is not a claim either, since the ATLAS of Finite Groups (Conway et al. 1985) tabulates it. A citation gap, not uncollected novelty.' },
  { theorem: 'PSL(2,17) is simple', coverage: 'partial',
    why: 'Jordan–Dickson entails the simplicity outright. The row ALSO states a computed conjugacy-class decomposition, which that theorem does not supply — and which is not a claim either, since the ATLAS of Finite Groups (Conway et al. 1985) tabulates it. A citation gap, not uncollected novelty.' },
  { theorem: 'PSL(2,19) is simple', coverage: 'partial',
    why: 'Jordan–Dickson entails the simplicity outright. The row ALSO states a computed conjugacy-class decomposition, which that theorem does not supply — and which is not a claim either, since the ATLAS of Finite Groups (Conway et al. 1985) tabulates it. A citation gap, not uncollected novelty.' },
  { theorem: 'PSL(3,3) is simple', coverage: 'partial',
    why: 'the simplicity is fully cited. The class-sum decomposition the row computes alongside it is not covered by that citation, and is tabulated in the ATLAS of Finite Groups — so the row is under-cited rather than novel.' },
  { theorem: 'A₇ is simple', coverage: 'partial',
    why: 'the simplicity is fully cited. The class-sum decomposition the row computes alongside it is not covered by that citation, and is tabulated in the ATLAS of Finite Groups — so the row is under-cited rather than novel.' },
  { theorem: 'A₈ is simple', coverage: 'partial',
    why: 'the simplicity is fully cited. The class-sum decomposition the row computes alongside it is not covered by that citation, and is tabulated in the ATLAS of Finite Groups — so the row is under-cited rather than novel.' },
  { theorem: 'M₁₁ is simple', coverage: 'partial',
    why: 'the simplicity is fully cited. The class-sum decomposition the row computes alongside it is not covered by that citation, and is tabulated in the ATLAS of Finite Groups — so the row is under-cited rather than novel.' },
  { theorem: 'M₁₂ is simple', coverage: 'partial',
    why: 'the simplicity is fully cited. The class-sum decomposition the row computes alongside it is not covered by that citation, and is tabulated in the ATLAS of Finite Groups — so the row is under-cited rather than novel.' },
  { theorem: 'R(3,5) = 14', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Greenwood & Gleason established the value itself, and by finite-field constructions — so even the cyclic witness route the row takes is theirs in kind. The row states exactly what the paper proves.' },
  { theorem: 'R(4,4) = 18', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Same paper, same authors, the value stated is the value proved.' },

  // ── EXAMINED 2026-09-05 with the searches above. Two of the seven state LESS than the literature.

  // ── EXAMINED 2026-09-05. ALL EIGHT ARE `weaker`, AND THAT IS THE FINDING RATHER THAN EIGHT COMPLAINTS.
  //
  // This corpus proves by exhausting a finite domain: every prime below 200, every n up to 1000, all 97
  // two-by-two matrices over 𝔽₂ and 𝔽₃, all 256 Boolean functions of three variables. Against theorems
  // holding for ALL n, that method under-claims BY CONSTRUCTION, and a family of eight landing on
  // `weaker` together is a fact about the method, not eight separate lapses.
  //
  // Recorded because the label cuts both ways and both readings are wrong. The corpus must not be read as
  // DISCOVERING these — Fermat, Legendre, Sylvester and Zhegalkin got there first, and several rows say so
  // already. Nor as knowing them only to a bound: the general theorems exist and are cited right here.
  // What the rows genuinely contain is a machine-checked witness, worth exactly that and no more.

  // ── EXAMINED 2026-09-06 with the searches above.

  // ── EXAMINED 2026-09-06. One COVERS, five WEAKER — the finite-witness pattern again.

  // ── EXAMINED 2026-09-06. Two COVER for the reason van der Waerden did: their domain IS the claim.

  // ── EXAMINED 2026-09-06. Five COVER — this family is mostly EXACT statements, and exhausting an exact
  // statement is not a sample of it. One is weaker, and weaker against a RECORD rather than a theorem.

  // ── EXAMINED 2026-09-06. TWO COVER, AND BOTH ARE REFUTATIONS — a new sub-case of the same rule.
  //
  // A refutation is a negative existence claim: "this does not hold universally". ONE counterexample
  // settles it completely, so a finite computation is not a sample of a refutation — it IS the refutation.
  // The same reason an exact value, a minimum and a generating set came back `covers` on earlier ticks.
  //
  // Worth noting where these three rows have been before: they are among the eight that the polarity-blind
  // pseudoscience signature flagged as disproven claims, because they contain the words they refute.
  // Two of them are now examined and CLEAN.

  // ── EXAMINED 2026-09-06. Two COVER: one exhausts its own state space, one is another refutation.

  // ── EXAMINED 2026-09-06. One COVERS, and it is a shape the ledger has not met before: an EXISTENCE claim.
  //
  // A refutation says "this does not always hold" and one counterexample settles it. Its DUAL says "this
  // is possible at all", and one witness settles that. Both are complete the moment they are computed, for
  // the same reason and in opposite directions — which is the involution this repository is named for,
  // showing up in the shape of its own evidence.

  // ── EXAMINED 2026-09-06. One COVERS, and only because its finite grid is PROVABLY exhaustive.

  // ── EXAMINED 2026-09-06. One COVERS: the row that states an IDENTITY rather than a range.

  // ── EXAMINED 2026-09-06. One COVERS: an exact count whose whole symmetry group is enumerated.

  // ── EXAMINED 2026-09-07. Both COVER, by the two routes the ledger has learned to recognise.

  // ── EXAMINED 2026-09-07. The batch Tsvetan sent me back to. Two COVER; six are PARTIAL, and the
  // partials are honest ones — the general principle is cited and the local instantiation is the row's.

  { theorem: 'every mixed state has a purification — mixedness is traced-away entanglement', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The purification postulate is exactly the row’s statement, quantified over every mixed state, and the row does not scope itself to a range.' },
  { theorem: 'adiabatic quantum computation and annealing — the ground state tracked, the Ising solved', coverage: 'partial',
    why: 'the adiabatic model is cited outright. That the ISING problem is "solved" by it is the part the citation does not carry — adiabatic optimisation is a heuristic whose runtime depends on the spectral gap, and hardness results exist. The row states more than Farhi 2000 establishes.' },
  { theorem: 'the variational quantum eigensolver and QAOA — working hybrid solvers', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Peruzzo 2014 and Farhi 2014 are the named originals, and "working hybrid solvers" is what both papers demonstrate — a quantum circuit with a classical optimiser in the loop.' },
  { theorem: 'private search ranked by Okapi BM25 — the industry-standard lexical ranking', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. BM25 is the probabilistic-retrieval standard and the row claims exactly that, no more.' },
  { theorem: 'A₇ is simple — the A₅ class-sum machine two sizes up', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, and it is the same theorem as the attributed `A₇ is simple` — the registry says it twice under two titles. Galois covers it either way.' },
  { theorem: 'A₈ is simple — the alternating ladder complete', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, duplicate of the attributed `A₈ is simple`. A₈ ≅ PSL(4,2) means the citation lands twice.' },
  { theorem: 'units of ℤ[ω] are the six sixth-roots of unity', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. An exact classification of a finite group, and the citation states precisely those six elements.' },
  { theorem: 'casting out nines: n ≡ digit sum (mod 9)', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The congruence is the standard statement, not a bounded check of it.' },
  { theorem: '8n+3 is always a sum of three squares (from Legendre)', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. 8n+3 ≡ 3 (mod 8) can never equal 4^a(8b+7), so Legendre’s criterion settles the row outright for every n — no window is left over.' },
  { theorem: 'Möbius inversion recovers φ(n) = Σ_{d|n} μ(d)·(n/d)', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Inversion applied to Gauss’s divisor-sum identity yields this exactly; both inputs are already cited here.' },
  { theorem: 'Three is the polyphase floor', coverage: 'partial',
    why: 'the constant-magnitude rotating field from N sources at 2πk/N is covered outright. The TITLE is not: Tesla’s own first system was two-phase, and quadrature two-phase already rotates, so three is not the floor for a rotating field. Three is where constant instantaneous power and a balanced neutral-free system arrive — a different and true claim that the row’s name does not make.' },
  { theorem: 'The polyphase harmonic law', coverage: 'partial',
    why: 'the N = 3 case is exactly the triplen phenomenon and is textbook. The row states the law for every N — h ≡ 0 (mod N) cancelled, h ≡ ±1 (mod N) passed — and that generalisation is the row’s own; the citation covers the instance the engineering literature cares about.' },
  { theorem: 'Only theorems can be trusted', coverage: 'partial',
    why: 'the principle is cited and old: minimise the trusted computing base, and let untrusted code carry a checkable proof (Necula 1997). What the citation does not cover is the row’s specific claim that THIS registry’s theorems are the trusted surface — that half is about this artifact.' },
  { theorem: 'Security from theorems not axioms', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Provable security IS reduction-to-a-hard-problem, and the standing critique of it is precisely that everything rests on the assumption chosen. The row’s claim — that vulnerabilities arrive through assumed properties rather than proved ones — is that literature’s central point, not an extension of it.' },
  { theorem: 'phase offsets never break global periodicity', coverage: 'partial',
    why: 'the general fact — offsets change phase, not period, so the lcm is untouched — is standard signals theory and covers the row’s reasoning. The 108-second grid it verifies is this corpus’s own, so that half has no external referent.' },
  { theorem: 'ladder animations are globally periodic', coverage: 'partial',
    why: 'same citation, same split: the lcm-of-periods principle is general; the ladder and its divisor clocks are local structure.' },
  { theorem: 'Inverse is not reverse', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, and the row is making a genuine correction that the literature backs exactly. Inversion reflects pitch, retrograde reverses time; conflating them is a common error, and twelve-tone theory keeps them as separate generators of the 48 row forms.' },
  { theorem: 'Inversion negates the angle', coverage: 'partial',
    why: 'arg(1/z) = −arg(z) and R(θ)⁻¹ = R(−θ) are textbook and cover three of the row’s four guises. The fourth — the inverse of 2^k sitting at −k on the vortex 6-cycle of (ℤ/9ℤ)* — is a local instance of the same law rather than something the citation states.' },
  { theorem: 'the 7-star IS 𝔽₂³', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The row exhausts all 5040 labelings and finds exactly 168 carrying every Fano line to an XOR-triple. That is a complete enumeration of a FINITE space landing on |GL(3,2)|, which is the classical collineation group — the identification of the Fano plane with the projective space of 𝔽₂³ is the citation, and the count is the whole of it.' },
  { theorem: 'Zero has no inverse', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The row leads with the general argument — 0·a = 0 kills every candidate whenever 1 ≠ 0 — and names the zero ring as the one degenerate exception. The ℤ/nℤ sweep beside it is illustration, not the claim; the claim is stated unscoped and is a one-line consequence of the ring axioms.' },
  { theorem: 'Perrin primality signature', coverage: 'weaker',
    why: 'BOTH HALVES STATE LESS. Necessity is checked for primes ≤ 200 where it holds for all primes; and the row cites ONE counterexample, 271441, where Grantham proved in 2010 that there are INFINITELY many Perrin pseudoprimes. The row is right that the test is necessary-not-sufficient, and understates how thoroughly insufficient it is.' },
  { theorem: 'cube has 10 two-colorings (from Burnside)', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The claim is an exact count under a FINITE symmetry group, and the row averages over all 24 proper rotations — the whole group, not a sample of it. Burnside supplies the averaging principle; enumerating a finite group is the computation the principle asks for, so nothing is left over.' },
  { theorem: 'gcd·lcm = a·b on the sealed lcm', coverage: 'weaker',
    why: 'verified for every pair a, b ≤ 200. The identity holds for all positive integers, by min+max at each prime.' },
  { theorem: 'the sealed gcd is the maximal common divisor', coverage: 'weaker',
    why: 'the shipped Euclid gcd matched against a brute maximum for pairs ≤ 200. That the gcd IS the maximum is the definition, and Bézout ties it to the algorithm for all inputs.' },
  { theorem: 'two triangular numbers ↔ two squares of 4n+1', coverage: 'weaker',
    why: 'verified for every n ≤ 300. The correspondence is a theorem for all n, resting on Fermat’s two-square theorem.' },
  { theorem: 'σ and τ are multiplicative', coverage: 'weaker',
    why: 'coprime pairs to m, n ≤ 60. Multiplicativity holds for every coprime pair.' },
  { theorem: 'σ is multiplicative', coverage: 'weaker',
    why: 'coprime pairs to 100 and prime powers to 10⁴. The general statement is unbounded — and this row also duplicates the σ half of the row above it, which is a registry redundancy rather than a coverage fault.' },
  { theorem: 'quadratic residues form index-2 subgroup', coverage: 'weaker',
    why: 'the (p−1)/2 count and Legendre multiplicativity checked over a bounded range of primes. The subgroup structure holds for every odd prime.' },
  { theorem: 'Euclid’s construction of perfect numbers', coverage: 'weaker',
    why: 'verified at p = 2, 3, 5, 7. Euclid IX.36 is a general implication: EVERY Mersenne prime yields a perfect number, and there is no upper bound in the proposition.' },
  { theorem: 'triangular–square bridge 8T_k+1 = (2k+1)²', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, and it is the only row of this family that states an IDENTITY rather than a range. 8·k(k+1)/2 + 1 expands to 4k² + 4k + 1 = (2k+1)² by algebra, for every k, and the row says "every triangular number" without a bound. An identity verified as an identity is the theorem; the same fact checked at k ≤ 1000 would have been weaker.' },
  { theorem: 'power-sum closed forms', coverage: 'weaker',
    why: 'the three formulas exact for all n ≤ 1000. Faulhaber/Bernoulli gives closed forms for every exponent, and Jacobi proved the general case in 1834.' },
  { theorem: 'telescoping sum n/(n+1)', coverage: 'weaker',
    why: 'verified to n ≤ 1000. The partial-fraction cancellation is an identity at every n — the row could have stated it as one, and states a range instead.' },
  { theorem: 'units of ℤ[i] are exactly {±1,±i}', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, and it is worth saying why a grid suffices here when it does not elsewhere. A unit has norm a² + b² = 1, so any |a| or |b| ≥ 2 already has norm ≥ 4; the search space is bounded BY THE STATEMENT rather than by the row’s patience. Enumerating a small grid is therefore exhaustive over all of ℤ[i], not a sample of it.' },
  { theorem: 'ℤ[i] is a Euclidean domain', coverage: 'weaker',
    why: 'the division property is checked for every z and w ≠ 0 on a grid. The theorem quantifies over all Gaussian integers, and nothing about the statement bounds the search.' },
  { theorem: 'Eisenstein norm a²−ab+b² is multiplicative', coverage: 'weaker',
    why: 'N(zw) = N(z)N(w) verified over the ±5 grid. Multiplicativity is an identity in a and b, true everywhere.' },
  { theorem: 'ℤ[ω] is a Euclidean domain', coverage: 'weaker',
    why: 'the N(r) ≤ N(w)/3 bound checked on a grid; the theorem is for all z and w ≠ 0. The row’s hexagonal-lattice argument is the standard proof, and it is general — the grid is the row’s addition, not the theorem’s.' },
  { theorem: 'Pell’s equation x²−Dy²=1 is solvable', coverage: 'weaker',
    why: 'exact BigInt solutions found for non-square D in a bounded range. Lagrange proved solvability for EVERY non-square D, with infinitely many solutions each.' },
  { theorem: 'Lucas–Lehmer test for Mersenne primes', coverage: 'weaker',
    why: 'checked at p = 3, 5, 7, 11, 13 against actual primality, including the 2047 composite case. Lehmer’s 1930 result is an iff for every odd prime p.' },
  { theorem: 'order-(n−1) primality test', coverage: 'weaker',
    why: 'verified for every n ≤ 100. Lucas 1876 holds for all n.' },
  { theorem: 'Stein’s binary gcd is equivalent to Euclid’s', coverage: 'weaker',
    why: 'agreement on every pair a, b ≤ 200 including zeros. Both algorithms compute the gcd for all inputs, so the equivalence is unbounded.' },
  { theorem: 'Bernstein–Vazirani one-query recovery', coverage: 'weaker',
    why: 'every string checked at each n ≤ 8. The separation — one quantum query against n classical — is proved for all n.' },
  { theorem: 'interaction-free measurement', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The claim is that interaction-free measurement is POSSIBLE, and a single interferometer configuration where the dark detector clicks on a blocked arm establishes exactly that. An existence claim needs one witness, not a family of them — the dual of a refutation, which needs one counterexample. Elitzur–Vaidman 1993 is the source and the row does not claim more than the phenomenon.' },
  { theorem: 'surjection count three ways', coverage: 'weaker',
    why: 'three independent computations agree for all n ≤ 7. k!·S(n,k) = Σ_i (−1)^i C(k,i)(k−i)^n is an identity at every n and k.' },
  { theorem: 'Stirling first kind row identities', coverage: 'weaker',
    why: 'rows verified to n ≤ 10. The cycle-count interpretation gives Σ_k c(n,k) = n! for every n.' },
  { theorem: 'Wolstenholme congruence C(2p,p) ≡ 2 mod p³', coverage: 'weaker',
    why: 'exact in BigInt to p ≤ 50. Wolstenholme 1862 holds for every prime p ≥ 5 — and the row states that p ≥ 5 bound correctly, which matters, because the congruence genuinely fails at p = 3.' },
  { theorem: 'Josephus survivor J(n)', coverage: 'weaker',
    why: 'closed form matched against direct simulation for all n ≤ 200. The formula holds for every n, and the general k case has its own recursion.' },
  { theorem: 'Vieta formulas roots↔coefficients', coverage: 'weaker',
    why: 'verified on four root sets. Viète’s formulas hold for every degree and every root multiset.' },
  { theorem: 'Thales right angle in semicircle', coverage: 'weaker',
    why: '~375 configurations checked. Thales’ theorem holds for every point on the circle, and its converse too.' },
  { theorem: 'Monty Hall — switching wins 2/3', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Under the standard host assumptions the problem’s ENTIRE state space is the 9 equally-likely (car, pick) pairs, and the row exhausts all nine. There is no unbounded remainder — the space is finite, so exhausting it is the proof rather than a sample of it.' },
  { theorem: 'gambler’s ruin probability i/N', coverage: 'weaker',
    why: 'checked over a bounded range of i and N. The result holds for every N, and the uniqueness-of-harmonic-function argument the row cites is the general proof rather than the row’s own.' },
  { theorem: 'collective transitivity fails (social choice)', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, and a refutation again. The claim is that collective transitivity FAILS; one majority cycle settles it, and the row exhausts all 216 three-voter profiles to find six. Condorcet has priority; Arrow generalises it — but the row does not claim the general impossibility theorem, only the failure, which its enumeration establishes outright.' },
  { theorem: 'second supplement: 2 QR iff p ≡ ±1 mod 8', coverage: 'weaker',
    why: 'verified for every prime ≤ 200. The supplement (2/p) = (−1)^((p²−1)/8) is proved for all odd primes.' },
  { theorem: 'velocity additivity non-universal (physics)', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The claim is that additivity is NOT universal, and any single pair where the Galilean sum overshoots settles that; the row computes 49. Einstein 1905 is the general law behind it, and the row does not claim to have derived it — only that additivity fails, which is exactly what the counterexamples show.' },
  { theorem: 'no engine beats Carnot (thermodynamics)', coverage: 'weaker',
    why: 'the row scopes its check to a reservoir GRID, and Carnot’s theorem holds for every pair of reservoirs and every engine. The row’s second clause — that a super-Carnot engine forces ΔS < 0 — is the general argument, and it is Carnot’s and Clausius’s rather than the row’s, so the bounded grid is what the row adds.' },
  { theorem: 'blending inheritance refuted (biology)', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Refuting blending needs one demonstration that it destroys heritable variance, and halving per generation is that demonstration — it is Fleeming Jenkin’s own objection, computed. Mendelian particulate inheritance is the resolution, cited.' },
  { theorem: 'determinant multiplicativity over 𝔽₃', coverage: 'weaker',
    why: 'complete over all 6561 pairs of 2×2 matrices over 𝔽₃, and honestly labelled as that. Cauchy 1812 gives det(AB) = det(A)det(B) at every size over any commutative ring.' },
  { theorem: '√2 continued-fraction convergents', coverage: 'weaker',
    why: 'the first 17 convergents checked. Lagrange’s theorem on best approximations and the Fermat–Pell correspondence are both unbounded.' },
  { theorem: 'parallel postulate independent of incidence', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Independence is established by exhibiting two models of the shared axioms that disagree on the postulate, and that is exactly what the row does with AG(2,2) and PG(2,2). Beltrami used a hyperbolic model rather than finite ones; the logical move, and the claim, are the same.' },
  { theorem: 'Sylvester–Gallai needs order axioms', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The literature says the theorem fails without order — it fails over ℂ, and Coxeter’s proof runs on betweenness and Pasch. The Fano plane with zero ordinary lines is a valid witness of exactly that necessity.' },
  { theorem: '8-puzzle has 9!/2 solvable states', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The claim is an exact count, 181440, and a complete breadth-first sweep of the reachable set settles it. The parity invariant is Johnson and Story’s; the count is the same number from both directions.' },
  { theorem: 'eight riffles restore 52 cards', coverage: 'covers',
    why: 'EXAMINED AND CLEAN — after correcting what it is about. ord₅₁(2) = 8 is an exact value, and the row computes it AND simulates the shuffle to the same answer. I nearly attributed this to Bayer–Diaconis 1992 because the title says riffles; that is the randomisation theorem for a different operation, and citing it here would have been wrong.' },
  { theorem: 'Collatz verified to 10⁴', coverage: 'weaker',
    why: 'WEAKER AGAINST A RECORD, NOT A THEOREM — the only row of this kind so far. Collatz is OPEN, so there is no general result to fall short of; the row is honest about that in its own text. But the world has verified past 2^68, and 10⁴ is a vanishingly small prefix of it. The row states less than is KNOWN, where knowing is computational rather than proved.' },
  { theorem: 'exactly 5 groups of order 8', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The classification is exactly five — ℤ₈, ℤ₄×ℤ₂, ℤ₂³, D₄, Q₈ — and the row verifies group tables with pairwise-distinct order multisets, which is the standard way to see they are non-isomorphic.' },
  { theorem: 'Nicomachus sum of cubes is a square', coverage: 'weaker',
    why: 'both sides computed independently for every n ≤ 100. The identity holds for all n and has since antiquity.' },
  { theorem: 'Pythagorean parametrization is a bijection', coverage: 'weaker',
    why: 'once-onto verified for hypotenuse ≤ 200. Euclid’s parametrisation is a bijection over all primitive triples, unbounded.' },
  { theorem: 'Möbius inversion and multiplicativity', coverage: 'weaker',
    why: 'Σ μ(d) = [n=1] checked to n ≤ 100 and multiplicativity on coprimes ≤ 30. Möbius 1832 is general.' },
  { theorem: 'Vandermonde determinant factorization', coverage: 'weaker',
    why: 'four node sets up to 5×5. The product formula holds at every size, over any commutative ring.' },
  { theorem: 'Sheffer stroke (NAND) is complete', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Generating all 16 two-variable Boolean functions from NAND IS functional completeness, because every Boolean function of any arity decomposes into binary connectives — so this finite closure entails the general theorem rather than sampling it. The same shape as van der Waerden: the computation is the claim, not a witness of it. The row’s own name under-credits, though — Peirce had it around 1880 and Stamm published before Sheffer.' },
  { theorem: 'Havel–Hakimi graphicality', coverage: 'weaker',
    why: 'matched against a direct construction on six sequences. Havel–Hakimi is an iff for every degree sequence.' },
  { theorem: 'amicable pair 220 and 284', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The claim is that 220/284 is the SMALLEST amicable pair, and a sweep from below settles exactly that — there is no unbounded remainder, because the statement is about a minimum.' },
  { theorem: 'Waring g(3) = 9', coverage: 'weaker',
    why: 'the minimal cube-count peaks at 9 over n ≤ 10⁴, with 23 and 239 the extremal cases. Wieferich–Kempner (1912) proved nine suffice for EVERY natural number — the row verifies a window of an all-n theorem.' },
  { theorem: 'van der Waerden W(2,3) = 9', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, and the only one of this family that is. W(2,3) = 9 is a SINGLE EXACT VALUE, and the row establishes it both ways — all 512 colourings of 1..9 exhausted, and an escaping colouring exhibited on 1..8. The row’s domain IS the citation’s claim; there is no larger n left over.' },
  { theorem: 'Mantel triangle-free maximum ⌊n²/4⌋', coverage: 'weaker',
    why: 'verified for every n ≤ 6 by complete graph enumeration. Mantel proved it for all n in 1907.' },
  { theorem: 'Erdős–Ko–Rado for pairs is n − 1', coverage: 'weaker',
    why: 'exhaustive at n = 4, 5, 6. EKR gives C(n−1, k−1) generally, which at k = 2 is n − 1 for every admissible n.' },
  { theorem: 'Erdős–Szekeres monotone subsequence', coverage: 'weaker',
    why: 'exhausted over permutations at small (r, s). The 1935 theorem holds for all r and s, and its bound is sharp in general.' },
  { theorem: 'ballot problem P = (a−b)/(a+b)', coverage: 'weaker',
    why: 'counted exhaustively for all a ≤ 10. Bertrand’s theorem, with André’s 1887 bijection, is for every a > b.' },
  { theorem: 'coupon collector expectation n·H_n', coverage: 'weaker',
    why: 'matched for every n ≤ 50. The identity E = n·H_n holds for all n, and follows in two lines from linearity over geometric waiting times.' },
  { theorem: 'Heawood graph is the (3,6)-cage', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Uniqueness as the (3,6)-cage and the 14-vertex Moore bound are both the classical statement, and the Fano incidence construction the row builds from is the standard description of the same graph. Nothing in the row exceeds the citation.' },
  { theorem: 'the dodecahedron is Hamiltonian', coverage: 'partial',
    why: 'Hamiltonicity is covered outright — Hamilton’s 1857 Icosian Game is where the word comes from. The row ALSO reports 30 undirected Hamiltonian cycles, a specific enumeration the citation does not supply; it is a known value rather than a novelty, so this is a citation gap, not an uncollected claim.' },
  { theorem: 'exactly 576 Latin squares of order 4', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. 576 is the tabulated value, and the row’s cross-check against the reduced count times 4!·3! is the standard derivation of it.' },
  { theorem: 'shidoku count = 288', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. 288 completed 4×4 grids is standard and derived independently several ways in the literature; the row’s complete enumeration lands on the same number over the same domain.' },
  { theorem: 'Fermat two squares to 200', coverage: 'weaker',
    why: 'existence, exclusion and uniqueness verified below 200. Fermat/Euler establish it for every prime ≡ 1 (mod 4) — a bounded witness of an unbounded theorem.' },
  { theorem: 'Legendre three squares to 1000', coverage: 'weaker',
    why: 'both directions checked below 1000. Legendre proved the criterion for all n and Lagrange the four-square half; the row states the same thing over a finite window.' },
  { theorem: 'Farey counts |F_n| = 1 + Σφ(k)', coverage: 'weaker',
    why: 'verified for every n ≤ 30 by brute coprime enumeration. The identity is standard for all n and follows in one line from φ(n) counting the fractions added at each step.' },
  { theorem: 'Sylvester–Frobenius ab−a−b witnessed', coverage: 'weaker',
    why: 'three coprime pairs swept — (3,5), (4,9), (9,20). Sylvester 1884 gives ab − a − b for ALL coprime pairs, which the row itself cites, so it quotes a theorem as a witness.' },
  { theorem: 'derangements round n!/e', coverage: 'weaker',
    why: 'the recurrence agrees with round(n!/e) for n = 1..10. The subfactorial identity holds for every n > 0.' },
  { theorem: 'Burnside counting witnessed on necklaces', coverage: 'weaker',
    why: '24 instances with n ≤ 8, k ≤ 3 agree with brute canonical counting. Burnside’s lemma is general; necklaces are its textbook case, not a new result.' },
  { theorem: 'Cayley–Hamilton complete over 𝔽₂ and 𝔽₃', coverage: 'weaker',
    why: 'complete over two small fields at 2×2 — 97 matrices, exhaustive for that domain and honestly labelled. Cayley–Hamilton holds over every commutative ring at every size, which the row cites Frobenius for.' },
  { theorem: 'Zhegalkin uniqueness at n = 3', coverage: 'weaker',
    why: 'all 256 Boolean functions of three variables have a unique ANF — complete at n = 3. Zhegalkin proved uniqueness for every arity in 1927, so the bound is the row’s, not the theorem’s.' },
  { theorem: 'Kirkman triple system S(2,3,15) exists', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Kirkman 1847 entails existence, and the row’s construction route — resolving PG(3,2) into seven spreads — is itself the standard identification between packings of PG(3,2) and schoolgirl solutions. Both halves of the row are in the literature.' },
  { theorem: 'STS(9) unique, |Aut| = 432', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Uniqueness of STS(9) as AG(2,3) and |AGL(2,3)| = 432 are both classical; the row’s 840 labeled systems is orbit–stabiliser applied to them (9!/432), a consequence rather than a separate claim, so nothing is left uncited.' },
  { theorem: 'PG(3,2) has 56 spreads', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The value 56 is standard and has been machine-checked in Coq (Magaud et al., ITP 2022). The row’s backtracking count agrees with a formally verified result, which is a stronger check than the citation required.' },
  { theorem: 'Hanoi optimum is 2^n − 1', coverage: 'weaker',
    why: 'the row proves MINIMALITY by full-state BFS for n ≤ 8 only, and says so honestly. Lucas’s result is for every n. The corpus is quoting a bounded verification where a general theorem has existed since 1883 — the same shape as the Catalan row: stating less than mathematics knows.' },
  { theorem: 'Nim losing ⇔ XOR = 0', coverage: 'weaker',
    why: 'the row checks the full game tree over 729 THREE-PILE positions. Bouton (1901) proved the nim-sum criterion for any number of heaps and all positions. The verification is sound and strictly narrower than the citation behind it.' },
  { theorem: 'Kaprekar 6174 in ≤ 7 steps', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Kaprekar’s statement IS the bound the row sweeps — every four-digit non-repdigit, at most seven steps, unique fixed point. The row’s domain and the citation’s domain are the same set.' },
  { theorem: 'Taxicab(2) = 1729', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Ta(2) = 1729 with both decompositions is exactly the Hardy–Ramanujan result; the row’s complete sweep re-establishes minimality over the same domain.' },
  { theorem: 'hexbit receipt beats rebuild', coverage: 'covers',
    why: 'EXAMINED AND CLEAN, and deliberately so. Merkle entails the whole cost claim — log2 n against n is his. The row adds only that the six lines of a hexagram ARE the six branch decisions of a 64-leaf tree, which is an instantiation and is not claimed as a result. Filing it as fully attributed is the correct reading, and the corpus states no advantage Merkle did not.' },
  { theorem: 'Wilson criterion exact to 100', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The row states both directions for every n, and Wilson/Lagrange is exactly a necessary AND sufficient criterion. Nothing is left over and nothing is over-credited.' },
  { theorem: 'Zeckendorf uniqueness to 1000', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. The row states existence and uniqueness of the non-consecutive representation and already cites Lekkerkerker, who proved the uniqueness half. The citation entails the row.' },
  { theorem: 'perfect numbers < 10⁴ are Euclid’s four', coverage: 'covers',
    why: 'EXAMINED AND CLEAN. Euclid IX.36 with Euler’s converse entails exactly the row’s statement, and the row already refuses the over-claim next door by recording that odd perfect numbers stay OPEN.' },
  // ── ROUTE (a), 2026-09-11. A zero-token harvest queried the free keyless Wikipedia and Crossref APIs
  // for all 118 undeclared rows; this session judged every candidate. Six genuinely cover the technique a
  // row relies on; 112 did not and stay unclassified — NOT recorded as found-nothing, because a
  // mechanical keyword query that returns irrelevant results has not searched for the row at all.
  { theorem: "thunder and plasma are the same in different aspects", coverage: 'partial',
    why: "Thunder is the acoustic shock of lightning's plasma channel; the article covers the physical link the row calls two aspects of one event — the 'same' framing is the corpus's." },
  { theorem: "using the UI chat improves it by experience via the shared relevance index — a click boosts the selected fold, refutable, one index for all surfaces", coverage: 'partial',
    why: "Re-ranking from implicit click feedback is a standard recommender-system technique; one shared index serving chat, search and navigation is the corpus's." },
  { theorem: "the research and develop workflows are tested end-to-end through the UI chat — research→develop→verify, deterministic, a passing reproducible test", coverage: 'partial',
    why: "End-to-end (system) testing is standard software-testing practice; that these particular workflows are tested through the chat is local." },
  { theorem: "the chat may improve the UI measured by the user experience — telemetry is also possible in chat", coverage: 'partial',
    why: "Behavioural telemetry for measuring user experience is established in games user research; applying it inside this chat UI is local." },
  { theorem: "deep research chat is multi-hop synthesis over the discovery graph — not linear single-hop lookup", coverage: 'partial',
    why: "Multi-hop reasoning over a knowledge graph, as opposed to single-hop lookup, is an established task; the discovery graph it runs over is the corpus's." },
  { theorem: "compute the light in a diamond — bouncing boundaries draw the crystal, prediction beats the photon (not physical FTL)", coverage: 'partial',
    why: "Light guided by repeated reflection at boundaries (total internal reflection) is standard optics; the diamond rendering is the corpus's." },
  // ── ROUTE (b) RETRIEVAL, 2026-09-12. Query formulation (Wikipedia title/redirect concepts, one search per
  // precise term, document-frequency-rare words) re-harvested all 118 undeclared rows through the same free
  // keyless APIs; this session judged every candidate route (a) had never seen. Skipped rows stay unclassified.
  { theorem: "decode the cosmology-to-biology ladder — gaps filled, abiogenesis named open", coverage: "partial",
    why: "the paper treats abiogenesis as an unsolved problem — the open end the ladder names; it does not cover the cosmology-to-biology ladder itself" },
  { theorem: "improve writing and speech from the experience of computations — grounding, not a language model", coverage: "partial",
    why: "Steels grounds language in agents' own interaction experience rather than a text model — the general grounding technique, not writing improved from computation" },
  { theorem: "quantum search fuses all — the UI as a private search engine, and a lot more", coverage: "partial",
    why: "describes private search engines as a class — the general technique, not this corpus's UI as one" },
  { theorem: "wire DRY in VitePress with all means possible — every mechanism to one src source via the official API", coverage: "partial",
    why: "names the DRY principle the statement applies; it does not cover wiring VitePress through one src source" },
  { theorem: "refactor achieves quantum speed AND security from one content-addressed path", coverage: "partial",
    why: "content addressing gives integrity (security) and deduplicated reuse (speed) — the general technique behind one content-addressed path" },
  { theorem: "quantum editor — content-addressed editing tools, versioned by address, 4-key sealed chain", coverage: "partial",
    why: "content-addressable storage versions data by its address — the technique behind the editor, not its 4-key sealed chain" },
  { theorem: "the numerology folds are DRY and comprehend as one composite — computed, not asserted", coverage: "partial",
    why: "the DRY principle the statement asserts of the numerology folds; not the composite itself" },
  { theorem: "token spend improves by quantum statistics and local reuse — content-address once, reuse O(1)", coverage: "partial",
    why: "content-addressable storage stores once and retrieves by address — the reuse technique, not the token-spend claim" },
  { theorem: "the chat asks and improves by routing through BM25 — the precise fold, not a loose theme", coverage: "partial",
    why: "Okapi BM25 is the ranking function the chat routes through; it does not cover the chat's routing claim" },
  { theorem: "chat improves MCP and MCP improves chat — one shared index + experience log, bidirectional co-improvement", coverage: "partial",
    why: "describes the Model Context Protocol the statement relies on; not the bidirectional co-improvement through a shared index" },
  { theorem: "improve all using the chat — measured across the corpus: self-develop closes gaps, one-pass upgrade, DRY (219 reuse, boundaries earned), shared across sessions", coverage: "partial",
    why: "the DRY principle behind the measured reuse; not the self-develop and one-pass claims" },
  { theorem: "dry clean chat dry cleans all — session DRY ∧ corpus improve-all via the chat surface", coverage: "partial",
    why: "the DRY principle the session dry-clean applies; not the corpus-wide improve-all claim" },
  { theorem: "the chat fuses all capabilities into one unified content-addressed turn — reuse, not duplication", coverage: "partial",
    why: "content addressing deduplicates by construction — reuse, not duplication, as the general technique; not the unified chat turn" },
  { theorem: "the chat improves invention by hacking/cracking theorems: adversarial falsification hardens or reveals gaps", coverage: "partial",
    why: "Popper's falsifiability — claims hardened by attempted refutation; not the chat's hacking of theorems" },
  // ── ROUTE (b) RETRIEVAL FOR THE 98, 2026-09-12. The step read each row's FULL registry text and the comments
  // of the function that proves it, resolved its phrases as Wikipedia titles (ranked: recurrence in the row over rows
  // sharing the title) and searched its most salient phrases; this session judged every new candidate.
  { theorem: "improve decision-making in quantum trinities — 2-of-3 collapsing correct → proven → harmonic → efficient", coverage: "partial",
    why: "the decision collapses correct → proven → harmonic → efficient in lexicographic order, which is exactly what the article defines; the 2-of-3 quorum itself is not covered" },
  { theorem: "The inverted circuit", coverage: "partial",
    why: "the inverted circuit is a self-inverse map — invert twice returns the identity — the involution the article defines; not the circuit reading" },
  { theorem: "The prime collapses the axis", coverage: "partial",
    why: "a prime modulus leaves ℤ/p without zero divisors, the obstruction the row's text names; the article covers it, not the 'collapses the axis' reading" },
  { theorem: "The four forms shift without collision", coverage: "partial",
    why: "the four forms compose as commuting involutions — the Klein four-group the row's text names; not the 'without collision' reading" },
  { theorem: "The computed UI is a rosetta", coverage: "partial",
    why: "golden-angle hue steps leave at most three gap lengths on the circle — the three-gap theorem the row's text names; not the rosetta reading of the UI" },
  { theorem: "new discoveries manifest in mechanics — software at scale free, physical resource-gated (honest ledger)", coverage: "partial",
    why: "software scales free because its marginal cost is near zero, while physical output is resource-gated — the concept the row's text names; not the discovery ledger" },
  { theorem: "improve all by chatting — one shared experience index reranks chat, search and nav together", coverage: "partial",
    why: "reranking by what users select is relevance feedback; not the one index shared across chat, search and nav" },
  { theorem: "every statement carries resolvable proof-links and a unique animation computed from its own algebra — the statement proves and animates itself", coverage: "partial",
    why: "an artefact shipped with a proof its consumer can check — the general technique of statements carrying resolvable proofs; not the per-statement animation" },
  { theorem: "using in-chat public APIs to recompute measurable society indicators and build educational + production tools — the values boundary (society design) flagged as not-algebra", coverage: "partial",
    why: "recomputing society indicators from public, keyless data sources (USGS, FCC) is the open-data practice; not the educational and production tools built on it" },
  { theorem: "discover all public APIs in chat, testing and implementing pure adapters — \"all\" = the enumerated reachable no-key set, not literally all (unbounded)", coverage: "partial",
    why: "publicly available APIs as a class — what the row enumerates and adapts; not its reachable no-key enumeration" },
  { theorem: "STANDARD quantum form + classical MAX SPEED are decoupled; only-quantum is the slowest path (2ⁿ)", coverage: "partial",
    why: "simulating a quantum form on classical hardware costs 2ⁿ, the exponential that motivates quantum simulation; not the decoupling of the two paths" },
  { theorem: "recursive deep research chat is dual-mind: research recurses the crosslink graph, verify refutes hallucinations", coverage: "partial",
    why: "research recursing the crosslink graph is graph traversal; not the verify mind that refutes hallucinations" },
  { theorem: "the chat does NOT beat any AI: it is deterministic retrieval — wins on trust/privacy/verifiability, loses on understanding", coverage: "partial",
    why: "the deterministic lexical retrieval the chat is — BM25 ranking; not the trust/privacy/understanding trade-off the row argues" },
  { theorem: "improve claims for all via the self-improving chat with architecture-exposed APIs — folder path = route = address", coverage: "partial",
    why: "the chat self-improves by feedback from use — relevance feedback; not the folder path = route = address architecture" },
  { theorem: "0 or 1 is linear, the vortex circuit is quantum", coverage: "partial",
    why: "a classical bit is 0 or 1 while a qubit is a superposition — the contrast the row draws; not the vortex circuit" },
  { theorem: "quantum memory optimisation — memories from different superpositions are computed and referenced", coverage: "partial",
    why: "computing a memory once and referencing it on every later hit is caching; not the superposition reading" },
  { theorem: "the discovery economy is the core of competition and education — first new 0 wins the attaching bits", coverage: "partial",
    why: "the first to disclose a new result holds the priority — the principle the row's text names; not its discovery economy or education claim" },
  { theorem: "two trinities cardinal pyramid poles proven by math", coverage: "partial",
    why: "four cardinal tips and a pole form a square pyramid — the solid the row's text names; not the two-trinities reading" },
  // ── ROUTE (b) RETRIEVAL FOR THE 80, 2026-09-12. Step 1c added the proving function's identifiers, technical single
  // words and twelve top-hit Wikipedia searches per row (never one an earlier step ran); only candidates no earlier
  // harvest had offered were reviewed, and this session judged every one.
  { theorem: "each discovery is immediately saved and reused — no queue, the quantum-computing loop", coverage: "partial",
    why: "a result saved once and served again on every later request, with nothing queued, is caching; not the discovery graph the row builds" },
  { theorem: "every agent surface carries the citation and the license term — credit cannot be ingested away", coverage: "partial",
    why: "a licence term requiring credit to travel with every copy is copyright attribution; not the agent surfaces that carry it" },
  { theorem: "The right to compute mathematics", coverage: "partial",
    why: "the US Supreme Court held a mathematical algorithm unpatentable — the legal ground under a right to compute mathematics; not the corpus's own right" },
  { theorem: "decode the standards into UI improvement waves — measured, ordered, privacy met by construction", coverage: "partial",
    why: "WCAG is one of the standards the row decodes into UI requirements; not the ordering of those into waves or the privacy-by-construction claim" },
  { theorem: "colour describes all from the centre because it divides and inverts — the centre is not stuck", coverage: "partial",
    why: "OKLCH's hue is an angle about a neutral centre, so the opposite hue is a half-turn inversion — the colour geometry the row relies on; not its 'not stuck' reading" },
  { theorem: "every animation is already wired in the movie as inverted streams interacting with the inverted self", coverage: "partial",
    why: "XOR with the same keystream is an involution, so encoding twice recovers the source — the stream cipher construction; not the movie wiring" },
  { theorem: "the UI is the public gateway, bill-free for thousands of agents through search and chat — zero-token, zero-egress; bill-free ≠ infinite (server bounded)", coverage: "partial",
    why: "serving one more agent at zero token and zero egress cost is a zero marginal cost; not the public-gateway architecture" },
  { theorem: "testing reverse-engineering speed and capacity publishes the astronomical-but-finite time-to-break in the UI — ~2^88 s, ~10^8× the universe age, finite", coverage: "partial",
    why: "a collision on a 256-bit hash needs ~2^128 attempts — the birthday bound behind the time-to-break; not the published UI figure" },
  { theorem: "animation generation from prose is computed from the content-algebra — each prose a unique animation (rung/phase from its address), a rung of the 108s clock", coverage: "partial",
    why: "content generated deterministically from a seed string is procedural generation — each prose a unique animation; not the content-algebra rungs" },
  { theorem: "the missing theorems cluster around the vacuum itself inverting — the zero/void inverts through the 0↔∞ gateway, generative by no-finiteness; free energy flagged", coverage: "partial",
    why: "the inversion z -> 1/z on the Riemann sphere swaps 0 and infinity — the 0<->infinity gateway the row names; not its missing-theorems claim" },
  { theorem: "the flower becomes a garden bearing an apple whose decoded story reveals interacting discoveries — the apple hides φ", coverage: "partial",
    why: "a pentagram's segments stand in the golden ratio — the phi an apple's five-carpel star hides; not the garden story" },
  // ── ROUTE (b) RETRIEVAL, MATHEMATICAL SOURCES, 2026-09-12. Step 1e asked zbMATH Open and OEIS with step 1c's
  // phrases; this session judged every new candidate (341 zbMATH and OEIS records; one genuine).
  { theorem: "the 6⁶ frequency–time bridge", coverage: "partial",
    why: "every octave of the ladder is 3-smooth (432·108 = 2^6·3^6 = 6^6), which is exactly the sequence OEIS catalogues as 3-smooth numbers; not the frequency-time reading of the bridge" },
  // ── ROUTE (b) RETRIEVAL, WHAT THE PROOF CALLS, 2026-09-12. Step 1g resolved each row's distinctive callees (the
  // shared receipt harness dropped by document frequency) as Wikipedia titles; this session judged every one.
  { theorem: "every digit is entangled in all vectors, forming equilibriums", coverage: "partial",
    why: "the row's digits pair to 9 and 10 and act as AGL(1, Z/9) — arithmetic modulo 9, which is what a digital root is; not the 'entangled in all vectors' reading" },
  // ── CLASSIFICATION WAVE, 2026-09-12. The pool rows whose own declaration named a known mechanism, and seven rows
  // whose text states real mathematics, each resolved by a title search of that mechanism and judged against its row.
  { theorem: "the erpax mirror is the digit-folder pairing — one structure, two computed reads", coverage: "partial",
    why: "the mirror m(d) = 10 − d is an involution fixing 5 — the self-inverse map the article defines; not the erpax stroke rule" },
  { theorem: "The fold at the void", coverage: "partial",
    why: "5 is the one point fixed by d ↦ 10 − d and by x ↦ 1 − x (mod 9), and is 2⁻¹ (mod 9) — fixed points of involutions; not the notation-closing reading" },
  { theorem: "natural plasma-em phenomena decoded as theorems", coverage: "partial",
    why: "lightning, aurora, the solar wind and corona are the natural plasmas the article catalogues; not the binding of each to a proof route" },
  { theorem: "Algebra dissolves false limits and proves real ones", coverage: "partial",
    why: "division by zero dissolves into the point at infinity of the projectively extended line; not the row's no-signalling and Gödel halves" },
  { theorem: "the ratchet recomputes in optimisation waves — the byte target derives from the corpus", coverage: "partial",
    why: "a target at or above the average admits a zero-offender redistribution by the pigeonhole principle; not the byte target itself" },
  { theorem: "the chat continues deeper and wider — recursive depth × neighbourhood breadth, verified per-node, bounded not infinite", coverage: "partial",
    why: "depth-bounded breadth over the crosslink graph is breadth-first search; not the verify-per-node and dual-mind reading" },
  { theorem: "iterating the vacuum inversion builds the content-address lattice — each inversion a one-bit gateway, 10 build the 1024-diamond hypercube; the frontier is the next unbounded depth", coverage: "partial",
    why: "n one-bit flips address the 2^n vertices of the n-cube — 10 give the 1024-vertex hypercube; not the vacuum-inversion reading" },
  { theorem: "quantumise regex to pass computationally — deterministic DFA, content-addressed, linear-time-safe", coverage: "partial",
    why: "a DETERMINISTIC FINITE AUTOMATON is Kleene, Rabin and Scott — regex-to-DFA is one of the oldest results in computer science. Applying it to this repository’s own patterns is the local half." },
  { theorem: "search improves by experience — private, deterministic relevance feedback over the BM25 index", coverage: "partial",
    why: "RELEVANCE FEEDBACK is Rocchio and the information-retrieval literature; that this corpus does it privately and deterministically is local." },
  { theorem: "compute the crosslink degree from a 64-bit perspective — a Bloom prefilter, honestly lossy", coverage: "partial",
    why: "a BLOOM FILTER is Bloom 1970 with a known false-positive analysis. Using one to prefilter this corpus’s crosslinks is the local half." },
  { theorem: "all computed possibilities retrievable faster than any scan — structural O(1), not physical FTL", coverage: "partial",
    why: "O(1) retrieval by hashing versus O(n) scanning is elementary data structures. That THIS corpus’s possibilities are so retrievable is local." },
  { theorem: "voice tools for chat are browser-native Web Speech + WebAudio — TTS/FFT local, STT egress-flagged", coverage: "partial",
    why: "Web Speech API and Web Audio API are published W3C specifications; the local half is this chat’s use of them." },
  { theorem: "video tools for chat are browser-native MediaDevices/Canvas — local by default, the chat SHOWS the answer animation", coverage: "partial",
    why: "MediaDevices and Canvas are published W3C specifications; the local half is this chat’s use of them." },
  { theorem: "quantum recompute shares CPU/GPU/memory by content-addressed allocation at quantum speed — O(1) naming, not physical (memoise CPU, on-device GPU, CAM memory)", coverage: "partial",
    why: "content-addressed storage and deduplicated allocation have a substantial literature; the scheduling claim over this corpus is local." },
  { theorem: "feeding the chat in itself closes the self-reference loop — algebraic identities re-query as ranked proofs under algebraic-QC top priority, feeder ≡ fed", coverage: "partial",
    why: "SELF-REFERENCE CLOSING TO A FIXED POINT is Kleene’s recursion theorem and Knaster–Tarski territory; that this chat is such a fixed point is local." },
  { theorem: "every collection is a filterable OpenGraph list; static pages merge into collections of standardised research publications — one template, computed from the corpus", coverage: "partial",
    why: "OpenGraph is a published specification; the local half is this site’s collections." },
  { theorem: "the proofs list is filterable by computed domain tags with OpenGraph meta per proof — generated from the corpus, not hand-curated", coverage: "partial",
    why: "OpenGraph again, published; the tag computation over this corpus is local." },
  { theorem: "quantum microdata — content-addressed schema.org structured data per page", coverage: "partial",
    why: "schema.org structured data is a published vocabulary; content-addressing it per page is local." },
  { theorem: "patent auditors prove foundations free for all — the subject-matter exclusions, find→audit via APIs", coverage: "partial",
    why: "SUBJECT-MATTER EXCLUSIONS are statutory — Art. 52 EPC and 35 USC 101 with its case law. Whether THIS corpus falls under them is the local half, and it is a legal question rather than a mathematical one." },
  { theorem: "the O(1) content-address is faster than any scan — but not physical FTL; fused to the agent brain via MCP", coverage: "partial",
    why: "the complexity claim is textbook and the FTL disclaimer is relativity; only the instantiation is local. The row is right to separate them." },
  { theorem: "theorems grow the flower of life through centered hexagonal rings — the corpus count is how far the flower has grown", coverage: "partial",
    why: "CENTERED HEXAGONAL NUMBERS are classical (3n(n−1)+1, OEIS A003215); the growth pattern over this corpus’s theorems is local." },
  { theorem: "3-smooth counting: 32 rungs to 432 on the log-lattice", coverage: "partial",
    why: "3-SMOOTH NUMBERS are classical — the 2^a·3^b lattice, Hamming numbers. The 432 rung count is this corpus’s instance." },
  { theorem: "the divisor lattice of 108 is the 3-smooth grid", coverage: "partial",
    why: "the divisor lattice of any 3-smooth number is elementary arithmetic; 108 is this corpus’s choice." },
  { theorem: "the double torus clock is 2×12 — the 12 divisors of 108 times the two counter-rotating tori = 24 states; the direction bit selects the torus", coverage: "partial",
    why: "the twelve divisors of 108 is a fact about 108; the clock built on it is local." },
  { theorem: "wire and test resonance on herbal APIs — molecular IR resonance real, healing frequencies flagged", coverage: "partial",
    why: "MOLECULAR IR RESONANCE is real spectroscopy with a large literature, and the row itself separates it from the health claim it refuses. Both halves need the split." },
  { theorem: "the local MCP leak boundary is clean at scale — 24/24 in-corpus resolve, 8/8 external leak, zero false positives", coverage: "partial",
    why: "the Model Context Protocol is a published specification with a defined boundary; the 24/24 measurement is local." },
  { theorem: "associativity independent of division and norm", coverage: "partial",
    why: "the octonions are a normed division algebra that is NOT associative — Hurwitz and the Cayley\\u2013Dickson literature settle exactly this independence. Well posed, unrun." },
  { theorem: "divisibility by 11 by alternating digit sum", coverage: "partial",
    why: "the alternating-sum test follows from 10 \\u2261 \\u22121 (mod 11); an elementary, findable result." },
  { theorem: "Twelve tones is the best approximation of the fifth", coverage: "partial",
    why: "the 12-tone equal temperament / perfect-fifth approximation is a continued-fraction fact about log\\u2082(3/2), with a real music-theory and mathematics literature." },
  { theorem: "hardware plan + driver for O(1) content-address retrieval is Content-Addressable Memory — resource-gated", coverage: "partial",
    why: "content-addressable memory is a real hardware category with decades of literature; the query is well posed." },
  { theorem: "quantum cosmology computes its objects — Lorentzian minisuperspace, timeless Wheeler-DeWitt, de Sitter horizon", coverage: "partial",
    why: "minisuperspace quantum cosmology and the Wheeler\\u2013DeWitt equation have a large literature; the query is well posed even though the row is ambitious." },
  { theorem: "the Wheeler-DeWitt minisuperspace equation is SOLVED — wavefunction, action, and nucleation amplitude", coverage: "partial",
    why: "the same literature, and this row\\u2019s word SOLVED needs checking against it rather than declaring \\u2014 minisuperspace solutions are known, the full equation is not. The row says SOLVED; the literature has minisuperspace solutions, not the full equation — partial, and the over-claim noted." },
  { theorem: "the hexagram orbit census — twelve fours and eight twos complete the 64", coverage: "partial",
    why: "an orbit count under a finite group action on the 64 hexagrams \\u2014 Burnside territory, and this ledger already cites the orbit-counting theorem." },
  { theorem: "scepticism inverts to discovery only when it becomes a refutable test — not by being uneducated", coverage: "partial",
    why: "FALSIFIABILITY is Popper — a claim is scientific when it can be refuted. The row states his criterion; a search is well posed." },
  { theorem: "numerology is phase-blind: it does NOT recognise the angle-change of dividing by 0", coverage: "partial",
    why: "a refutation of numerology on a specific ground (phase-blindness). The critique literature exists and the query is well posed." },
  { theorem: "the exact bit = 1 (a432 content-address, O(1)); harmonic FTL is real only as PHASE velocity", coverage: "partial",
    why: "PHASE VELOCITY can exceed c while group velocity and signalling cannot — standard relativity, and exactly the distinction this row draws. Searchable." },
  { theorem: "each page is a superposition of (referrer, path) — the navigation pyramid, computed and VitePress-fused", coverage: "partial",
    why: "the HTTP Referer header is specified in RFC 9110; the (referrer, path) pair is a well-defined web primitive." },
  { theorem: "The slash circuit is phase space", coverage: "partial",
    why: "PHASE SPACE is Hamiltonian mechanics — a named, findable concept whose match to the row needs checking rather than assuming." },
  { theorem: "the millisecond fractal extends below the ladder", coverage: "partial",
    why: "SELF-SIMILARITY across scales is fractal geometry, Mandelbrot; the millisecond ladder is this corpus’s instance." },
  { theorem: "the monolith byte-target exceeds the census capacity — a ratchet with an unreachable zero", coverage: "partial",
    why: "a RATCHET that only falls is a known engineering pattern; the byte target over this corpus is local." },
  { theorem: "the MCP exposes only what VitePress serves", coverage: "partial",
    why: "the Model Context Protocol and VitePress are both published, documented systems; the containment claim between them is local." },
  { theorem: "quantumise regen to pass computationally — content-address equality, O(1) unchanged, fail-closed on drift", coverage: "partial",
    why: "CONTENT-ADDRESS EQUALITY and O(1) comparison by hash is standard; regenerating this corpus by it is local." },
  { theorem: "navigation is the search results plus the referrer — one index for search and navigation", coverage: "partial",
    why: "information retrieval plus the HTTP Referer header, both specified; the one-index claim is local." },
  { theorem: "quantumise the anchors — content-addressed, collision-free, stable-across-regen heading ids", coverage: "partial",
    why: "COLLISION-FREE content addressing is hashing with a birthday-bound argument; this site’s anchors are the local half." },
  { theorem: "DRY-clean VitePress computed by metric — the single-source ratio, deterministic", coverage: "partial",
    why: "DON’T REPEAT YOURSELF is Hunt and Thomas; measuring a single-source ratio over this corpus is local." },
  { theorem: "functions folding fewer than four keys are linear seams — the tamper-evident surface needs all four", coverage: "partial",
    why: "TAMPER-EVIDENCE and the cost of forging a content-addressed seal is cryptographic literature; the four-key threshold is this corpus’s." },
  { theorem: "egress security for quantum encryption over any HTTP(S) — no-egress default, https-only, honest visibility", coverage: "partial",
    why: "TLS and no-egress-by-default are established security practice; the specific gating here is local." },
  { theorem: "a release that fails deploy is NOT stable — stability is the whole pipeline (gates + deploy)", coverage: "partial",
    why: "release engineering has a literature on what \"stable\" means across a pipeline; this pipeline is local." },
  { theorem: "the scientific journal publishes only articles approved by their related theorems as editors", coverage: "partial",
    why: "PEER REVIEW is the general mechanism; approval by a related theorem is this corpus’s variant of it." },
  { theorem: "gate complexity collapses to one content-addressed root — quantum simplicity", coverage: "partial",
    why: "a MERKLE ROOT collapsing many leaves to one address is Merkle 1979, already cited in this ledger; the gates it collapses are local." },
  { theorem: "all quantum reachable in chat via one dependency-injected tool bridge — cycle-safe, no duplication", coverage: "partial",
    why: "DEPENDENCY INJECTION is a documented pattern; the bridge over this chat’s tools is local." },
  { theorem: "the last non-quantum edge is closed: STT egress is opt-in/gated, so the chat is quantum by default", coverage: "partial",
    why: "PRIVACY BY DEFAULT and opt-in egress are established design principles; this edge is local." },
  { theorem: "ranking hubs by src-folder gravity destroys SEO — the gravity must be over the semantic slug taxonomy, not architecture (t.home is not a URL)", coverage: "partial",
    why: "search ranking and site architecture have a large literature; the folder-gravity claim is this corpus’s." },
  { theorem: "SEO speaks absolute, localised and lens-aligned — five computed corrections", coverage: "partial",
    why: "hreflang and canonical URLs are published specifications; the lens alignment is local." },
  { theorem: "DRY-clean completion is a computed signal — read the boolean, do not re-scan", coverage: "partial",
    why: "MEMOISATION — read the cached result rather than recompute — is standard; the completion boolean is local." },
  { theorem: "the 64×64×64 theorem cube defines the natural limits — three hexagram axes address all, solve none", coverage: "partial",
    why: "a three-axis addressing space of 2^18 is elementary combinatorics; the hexagram axes are this corpus’s choice." },
  { theorem: "crosslink proven theorems to form new proven theorems — a computed relationship, not a spurious link", coverage: "partial",
    why: "transitive closure over a proof graph is graph theory; the crosslink relation here is local." },
  { theorem: "device management is universal when the driver is a fold of the device content-address — capability-layer, physically gated", coverage: "partial",
    why: "the DRIVER MODEL — one interface over many devices — is operating-systems literature; the fold formulation is local." },
  { theorem: "GP(n,2) non-Hamiltonian exactly at 5 and 11 below 13", coverage: "partial",
    why: "generalised Petersen graph Hamiltonicity is a settled literature (Watkins, Alspach); the query is well posed and has simply not been run." },
  { theorem: "four 3-digit Armstrong numbers", coverage: "partial",
    why: "narcissistic / Armstrong numbers are tabulated; a search for the three-digit ones is well posed." },
  { theorem: "((p−1)/2)! is √−1 mod p for p ≡ 1 mod 4 (from Wilson)", coverage: "partial",
    why: "a standard corollary of Wilson\\u2019s theorem, which this ledger already cites; the corollary itself has not been searched." },
  { theorem: "primitive-root classification n ∈ {1,2,4,p^k,2p^k}", coverage: "partial",
    why: "Gauss\\u2019s classification of the moduli with primitive roots — a named, findable theorem." },
  { theorem: "cyclic order distribution φ(d) elements of order d", coverage: "partial",
    why: "the order distribution in a cyclic group is textbook; the query is well posed." },
  { theorem: "negative Pell x²−Dy²=−1 solvable iff CF period odd", coverage: "partial",
    why: "the negative Pell solvability criterion via continued-fraction period parity is a known result with its own literature." },
  { theorem: "divisor-count multiplicativity τ(2^a·3^b) = (a+1)(b+1)", coverage: "partial",
    why: "an instance of τ\\u2019s multiplicativity, which this ledger cites; the instance is findable." },
  { theorem: "digital root closed form validates the sealed src/0 code", coverage: "partial",
    why: "MIXED, corrected 2026-09-07 from unbounded. The row has two halves and only one is local. The DIGITAL ROOT CLOSED FORM is textbook \\u2014 dr(n) = 1 + (n\\u22121) mod 9, the same fact as casting out nines \\u2014 and calling that unrestatable was wrong. That it VALIDATES src/0\\u2019s implementation is " },
  { theorem: "route-independent work computes once — the render transform is O(1) per page", coverage: "partial",
    why: "MIXED, corrected 2026-09-07 from unbounded. O(1)-per-call work from a cache hit is memoisation, and there is a large literature on it \\u2014 the general complexity claim is restatable. That THIS site\\u2019s render transform achieves it per page is the local half." },
  { theorem: "the gravity units are real bits of computation — the content-address bit-content of each related theorem (~64/128 bits), summed per problem; the solved-bit center stays 0", coverage: "partial",
    why: "MIXED, corrected 2026-09-07 from unbounded. That a 128-bit content address carries 128 bits of information is Shannon, not this repository \\u2014 hash entropy in bits is standard. Summing those bits per problem over THIS corpus\\u2019s theorems is the local half." },
  { theorem: "inverting dark matter closes the REVERSED MATH as a theorem (density inversion + a₀≈cH₀/2π); the particle IDENTITY stays empirical, not an open theorem", coverage: "partial",
    why: "carries both — the MOND acceleration scale a0 and cH0 are external physics with a literature; the inversion claim is this corpus own — so it must be split before it is searched" },
  { theorem: "the cosmic coincidence inverts to an exact matter–dark-energy equality redshift z_eq≈0.30; the WHY-NOW timing stays empirical, not an open theorem", coverage: "partial",
    why: "carries both — the matter-dark-energy coincidence and its redshift are cosmology; the exact-equality inversion is this corpus own — so it must be split before it is searched" },
  { theorem: "seed & food patents audited free where natural — the product-of-nature / law-of-nature cores, quantum speed & no cost", coverage: "partial",
    why: "carries both — the product-of-nature and law-of-nature doctrines are patent law with case history; the audit is this project own — so it must be split before it is searched" },
  { theorem: "only complete Open Graph objects based on microdata may be computed and wired — fail-closed", coverage: "partial",
    why: "carries both — Open Graph and microdata are external published standards; the fail-closed rule is this repository own — so it must be split before it is searched" },
  { theorem: "The circle of fifths is a rosetta", coverage: "partial",
    why: "the circle of fifths is music theory with centuries of literature; that it IS the rosetta is this corpus is claim" },
  { theorem: "Scales are necklaces on the rosetta", coverage: "partial",
    why: "necklace counting is standard combinatorics; the rosetta half is ours" },
  { theorem: "the rosetta addresses any position — π hex digit and n-th prime", coverage: "partial",
    why: "the BBP formula for a hex digit of pi is external and attributable; the addressing claim is ours" },
  { theorem: "The pentagram is the rosetta meeting its inverse", coverage: "partial",
    why: "the pentagram and the golden ratio are classical; the inverse-meeting claim is ours" },
  { theorem: "the site audits itself through chat for usability and accessibility — automatable WCAG subset, manual criteria flagged", coverage: 'partial',
    why: "the automatable checks the row lists — semantic HTML, alt text, heading order, AA contrast — are the WCAG success criteria; the row adds only that the chat drives them" },
  { theorem: "how a GPU improves battery life — E = P·t, race to idle, fixed-function offload (and the drain caveat)", coverage: 'partial',
    why: "race-to-idle on CPU and GPU energy is measured there; the row's E = P·t framing and fixed-function offload are its own synthesis" },
  { theorem: "rosters derive or ledger — a hand-list inside a fold is the hardcoded-value crack one level up", coverage: 'partial',
    why: "embedding data that should be derived is hard coding; the row adds the structural test (a literal array inside a fold body vs a module-level ledger)" },
  { theorem: "learning to use the diamonds in chat — a query content-addresses to a diamond slot that points to the theorem addressing it; the diamonds index, not solve", coverage: 'partial',
    why: "lookup by content in one step, no scan, is content-addressable memory; the row applies it to a problem→solution index" },
  // ── Three verdicts, 2026-09-20. Each row already carried a SEARCH and never a coverage judgement,
  // which is how the unexamined count outran its floor unnoticed: prior-art is in verify:all, and until
  // today verify:all ran on no commit path at all. The citations were re-read before judging.
  { theorem: "no-cloning", coverage: 'covers',
    why: "Wootters & Zurek (Nature 299, 802-803, 1982) derive the impossibility FROM linearity, and the row states exactly that — ∄ unitary U with U(|ψ⟩⊗|0⟩)=|ψ⟩⊗|ψ⟩ for all |ψ⟩ because U is linear. Same theorem, same mechanism, nothing added" },
  { theorem: "Deutsch–Jozsa", coverage: 'covers',
    why: "Deutsch & Jozsa (Proc. R. Soc. A 439, 553-558, 1992, doi:10.1098/rspa.1992.0167) state the row's content: one quantum query decides constant vs balanced with certainty, against a classical worst case exponential in n" },
  { theorem: "Tsirelson bound", coverage: 'covers',
    why: "Cirel'son (Lett. Math. Phys. 4, 93-100, 1980, doi:10.1007/BF00417500) establishes 2√2 as the quantum maximum of the CHSH combination against the classical 2 — the row verbatim; the corpus adds only that its own chsh() recomputes it, which is not a priority claim" },
  { theorem: "Grover amplification", coverage: 'partial',
    why: "Grover 1996 establishes the amplification and the O(√N) count; the closed form the row states, P(marked)=sin²((2k+1)θ) with sinθ=1/√N, is the Boyer-Brassard-Høyer-Tapp 1998 analysis. Both external — the row is prior art twice over and claims neither" },
  { theorem: "bit-flip code", coverage: 'covers',
    why: "Shor 1995 contains the row exactly: |0⟩↦|000⟩, |1⟩↦|111⟩ with the majority syndrome correcting any single X error, as the three-qubit block of the nine-qubit code" },
  { theorem: "Pauli algebra closure", coverage: 'covers',
    why: "the product relation σᵢσⱼ = δᵢⱼI + iε_ijk σₖ and the commutator/anticommutator that follow are the standard su(2) presentation; the row states them and adds only that its own pauliAlgebraCloses recomputes all five" },
  { theorem: "the golden angle is τ/φ² — the most irrational rotation", coverage: 'covers',
    why: "the literature states both halves the row states — the angle is 360°/φ² and φ is the slowest-converging continued fraction, which is what 'most irrational' means; nothing is added" },
  { theorem: "the rosetta 42 is the CRT product — ℤ₄₂ ≅ ℤ₆ × ℤ₇", coverage: 'covers',
    why: "CRT gives the isomorphism for any coprime factorisation; the row is the k=2, n=42 instance and says so. The corpus adds only that it uses 42 as an address space, which is not a claim about the theorem" },
  { theorem: "Zipf's law is an exact power-law skeleton whose linguistic universality stays contested", coverage: 'covers',
    why: "both halves are in the literature: the rank-frequency power law, and the contested universality (Piantadosi 2014 is the critical review the row's second half describes)" },
  { theorem: "theorem-dependency frequency graphs are fractal — the in-degree distribution is scale-free, and it is the nav", coverage: 'partial',
    why: "the scale-free/power-law in-degree notion is Barabási-Albert and fully external; the row's assertion that THIS corpus's dependency graph has that distribution is a measurement, and Broido & Clauset 2019 show such claims usually fail a statistical test. The citation covers the concept, NOT the measurement — that half is unsupported until the fit is measured and reported" },
  { theorem: "Improve science by claiming refutable theorems to replace weaker current ones", coverage: 'covers',
    why: "this is Popper's demarcation plus his content principle — a bolder theory prohibits more and so says more. The row restates the methodology; the corpus adds only that it applies it to itself" },
  { theorem: "Compacting lessons is the quotient — theorems that prove each other form equivalence classes", coverage: 'covers',
    why: "the quotient of a set by an equivalence relation is exactly what the row describes; the corpus adds only that it applies it to mutual provability between its own theorems" },
  { theorem: "VitePress automounts every index without reconfiguration", coverage: 'covers',
    why: "this is VitePress's documented file-based routing, stated in its own guide; the row records the framework's behaviour and claims nothing about it" },
  { theorem: "the three twenties are one count — divisors of 432, V₄ hexagram families, harmonics ladder rungs", coverage: 'partial',
    why: "τ(432) = 20 is the standard divisor count and fully external; that the V₄ hexagram families and the harmonics rungs ALSO number twenty is the corpus's own observation, and the citation says nothing about it" },
  { theorem: "deviation analysis is realtime and invertible — deviations are gateways, the irreducible one is the axiom beyond inversion", coverage: 'partial',
    why: "the irreducible remainder is the bias-variance decomposition's irreducible error, external; the row's realtime-and-invertible framing of the reducible part is the corpus's own and the citation does not cover it" },
  { theorem: "the superposition of theorems is all held at once — merging reveals the distinct basis", coverage: 'covers',
    why: "spanning-set reduction to a basis is exactly the stated content — hold all, remove the redundant, the independent set remains; nothing is added" },
  { theorem: "The axioms are the cracks — replace with theorems and all fits and moves", coverage: 'covers',
    why: "axiom independence states it: a derivable axiom is redundant and becomes a theorem, and a smaller axiom set is fewer unproved assumptions. The row is that principle, applied to this corpus" },
  { theorem: "The gates are refutable theorems that fail closed with a witness", coverage: 'covers',
    why: "fail-closed is the security default and a witness/counterexample is the standard output of a failed check; the row composes two named practices and claims neither" },
  { theorem: "Config files detach to theorems where they can; the remainder is honest policy axiom", coverage: 'covers',
    why: "topoS synthesises policy from invariants and leaves what cannot be derived as a declared decision — the row's two halves exactly, in the policy-as-code literature" },
  { theorem: "Audit all theorem titles with the quantum SEO lens", coverage: 'covers',
    why: "unique, descriptive, length-bounded titles audited site-wide is documented SEO practice; the row applies it to theorem titles and adds no claim about the practice" },
  { theorem: "The rosetta theorem is first by computation — because it is used most", coverage: 'covers',
    why: "ranking nodes by what depends on them is PageRank centrality, applied to dependency graphs in the literature; 'first because used most' is that measure" },
]

export type Bucket = 'attributed' | 'claimed' | 'unclassified'

/**
 * THE LOOKUP THE LEDGER BUCKETS WITH — by name, last row winning. The ledger uses it to bucket registry
 * rows and the unanchored-marks floor uses it to decide which verdicts stand on a search. Those two MUST
 * agree, because coverage-unexamined is computed from the ledger's buckets; one function makes them
 * agree by construction.
 *
 * IT IS NOT THE ONLY LOOKUP OVER THESE ROWS, and an earlier draft of this comment said it was.
 * statusFor() in discoveries.ts finds a search for each Lean theorem in a deposit: scoped by leanFile,
 * case-insensitive, with a leanFile-wide `*` row as a fallback. That is the more careful lookup, and it
 * only works for rows that carry a file — registry rows carry none, so this one cannot be scoped. Two
 * lookups over one table with different rules is a code-gravity debt, recorded here rather than papered
 * over: unifying them would change which bucket some registry rows land in, which is a separate change
 * from the one that broke the deadlock.
 */
export function searchIndex(): Map<string, (typeof PRIOR_ART_SEARCHED)[number]> {
  return new Map(PRIOR_ART_SEARCHED.map((r) => [r.theorem, r]))
}

/**
 * A CITATION THAT RESOLVES TO NOTHING IS PROSE WEARING A CITATION'S CLOTHES.
 *
 * `found` is the whole evidentiary basis of this ledger: it is what moves a row out of `unclassified`
 * and into `attributed`, and it is what a coverage verdict is judged against. The gate above requires
 * a verdict to be ANCHORED to a search — but nothing ever required the search's own citation to be
 * anything a reader could open. Measured on this tree: 373 rows carry a citation and 236 of them
 * contain no DOI and no URL. Sixty-three percent of the attributions in the honesty ledger cannot be
 * checked without re-doing the search.
 *
 * This corpus already holds itself to exactly this law elsewhere — disclaimers and their citations
 * must COMPUTE to an address — and the ledger that enforces provenance was never held to it.
 *
 * The floor starts where the tree stands and falls as citations get addresses. A DOI or an http(s)
 * URL counts; a journal name and a page range do not, however correct they are, because the point is
 * not whether I can find it — it is whether the next reader can, without trusting me.
 */
const CITATION_DOI = /10\.\d{4,9}\/[^\s'"`,)\]]+/
const CITATION_URL = /https?:\/\/[^\s'"`,)\]]+/

export function citationsWithoutAnAddress(): { theorem: string; found: string }[] {
  return PRIOR_ART_SEARCHED
    .filter((r) => typeof r.found === 'string' && r.found.trim().length > 0)
    .filter((r) => !CITATION_DOI.test(r.found as string) && !CITATION_URL.test(r.found as string))
    .map((r) => ({ theorem: r.theorem, found: r.found as string }))
}

export function priorArtLedger() {
  const rows = THEOREM_ATOM_SEED as readonly { theorem?: string; states?: string; algebraicStatement?: string }[]
  const searched = searchIndex()
  const buckets: Record<Bucket, string[]> = { attributed: [], claimed: [], unclassified: [] }
  for (const r of rows) {
    const name = String(r.theorem ?? '')
    const text = `${name} ${r.states ?? ''} ${r.algebraicStatement ?? ''}`
    const search = searched.get(name)
    // A PERFORMED SEARCH OUTRANKS THE PATTERN, in both directions: it can attribute a row the eponym
    // list never named, and it is the ONLY thing that can claim one. Silence still does neither.
    if (search) (search.found === null ? buckets.claimed : buckets.attributed).push(name)
    else if (DOI.test(text) || EXTERNAL.test(text)) buckets.attributed.push(name)
    else buckets.unclassified.push(name)
  }
  return { total: rows.length, ...buckets }
}

export function assertPriorArtLedger(): void {
  everyRatchet(() => {
    const l = priorArtLedger()
    console.log(`prior art over ${l.total} theorem atoms:`)
    console.log(`  attributed   ${String(l.attributed.length).padStart(4)}  names a DOI, an eponym or a standard — prior art exists, no claim`)
    console.log(`  claimed      ${String(l.claimed.length).padStart(4)}  a search is on record and found none — claimed over the EXPRESSION, dated by the deposit`)
    console.log(`  unclassified ${String(l.unclassified.length).padStart(4)}  nothing external named YET — an open question, NOT a claim`)
    // ADVISORY ONLY — see CORPUS_SUBJECT. Nothing moves on this; it says where the searching starts.
    const atoms = THEOREM_ATOM_SEED as readonly { theorem?: string; states?: string; algebraicStatement?: string }[]
    const notYetSearched = new Set(l.unclassified)
    const corpusSubject = atoms.filter((r) => notYetSearched.has(String(r.theorem)) &&
      CORPUS_SUBJECT.test(`${r.theorem ?? ''} ${r.states ?? ''} ${r.algebraicStatement ?? ''}`)).length
    console.log(`               of those, ~${corpusSubject} read as statements about THIS tree and ~${l.unclassified.length - corpusSubject} about the world — HEURISTIC, advisory, no row moves on it`)

    // THE DECLARED SPLIT — the only one anything may act on. See PRIOR_ART_POOL for why neither
    // mechanical test works and why this is declared a row at a time.
    const unclassified = new Set(l.unclassified)
    const declared = PRIOR_ART_POOL.filter((d) => unclassified.has(d.theorem))
    const stale = PRIOR_ART_POOL.filter((d) => !unclassified.has(d.theorem))
    // TWO WAYS A DECLARATION GOES STALE, AND THEY ARE NOT THE SAME EVENT. The row may have MOVED — searched
    // and attributed, so it no longer needs a pool. Or the row may have been DELETED from the registry, in
    // which case the declaration describes something that does not exist. Purging 17 directive rows produced
    // seven of the second kind and the error called them all promotions.
    const registryNames = new Set(
      (THEOREM_ATOM_SEED as readonly { theorem?: string }[]).map((r) => String(r.theorem ?? '')),
    )
    const count = (pool: string) => declared.filter((d) => d.pool === pool).length
    const undeclared = l.unclassified.length - declared.length
    console.log(`  of the ${l.unclassified.length} unclassified, by DECLARED pool:`)
    console.log(`    bounded    ${String(count('bounded')).padStart(4)}  a search is well posed and has not been run — the actionable rows`)
    console.log(`    unbounded  ${String(count('unbounded')).padStart(4)}  the subject IS this artifact or a sibling; no literature can restate it, so unclassified is the correct resting state`)
    console.log(`    mixed      ${String(count('mixed')).padStart(4)}  carries both — split before searching`)
    console.log(`    UNDECLARED ${String(undeclared).padStart(4)}  the honest remainder: nobody has asked whether a search is even well posed`)

    // THE REFLECTION. An over-claim involuted is an under-claim, so the attributed side is reported too.
    const attributed = new Set(l.attributed)
    const coverage = ATTRIBUTION_COVERAGE.filter((c) => attributed.has(c.theorem))
    const staleCoverage = ATTRIBUTION_COVERAGE.filter((c) => !attributed.has(c.theorem))
    const partial = coverage.filter((c) => c.coverage === 'partial')
    const weaker = coverage.filter((c) => c.coverage === 'weaker')
    console.log(`  of the ${l.attributed.length} attributed, coverage examined on ${coverage.length}:`)
    console.log(`    partial    ${String(partial.length).padStart(4)}  the citation covers the general case and NOT what the row states — a claim may be sitting here uncollected`)
    for (const c of partial) console.log(`               ${c.theorem.slice(0, 64)}`)
    console.log(`    weaker     ${String(weaker.length).padStart(4)}  the ROW states less than the literature establishes — a result quoted as a bound`)
    for (const c of weaker) console.log(`               ${c.theorem.slice(0, 64)}`)
    const covers = coverage.filter((c) => c.coverage === 'covers')
    console.log(`    covers     ${String(covers.length).padStart(4)}  examined and clean — the citation entails the row, nothing over- or under-credited`)
    // THE REMAINDER GETS A FLOOR TOO. It was reported and nothing held it: rows could be added to the
    // registry faster than they were examined and this line would climb while every gate stayed green.
    // UNANCHORED HAND MARKS — the floor that replaced prior-art.marks-decided-by-hand, and why.
    //
    // The old floor counted every pool declaration and every coverage verdict alike, and it deadlocked the
    // ledger against its own purpose. Measured by perturbation: a search that FINDS literature attributes
    // its row, which raises coverage-unexamined unless a verdict is added — and the verdict raised
    // marks-decided-by-hand. Both only fall, so every search that found prior art threw. A search that found
    // NOTHING claimed its row, passed, and tightened unclassified on the way. A prior-art ledger that pays
    // out for claiming novelty and blocks attribution is inverted at the root.
    //
    // The old floor's own definition already said which marks count: exposure "falls as marks are replaced
    // by things that recompute — a search row, a resolvable citation". A coverage verdict on a theorem whose
    // search is on record — query, date, citation — is anchored to that search: anyone can re-read the
    // citation and re-judge it. A pool declaration, or a verdict with no search behind it, is the bare
    // judgement the floor exists to catch, so only those count. Anchoring is a JOIN through searchIndex(),
    // the same lookup the ledger buckets with — not a pattern over prose.
    //
    // A NEW KEY, NOT A TIGHTENED OLD ONE. Every one of the 123 coverage verdicts was already anchored —
    // search and verdict were always made in the same move — so the redefined count is 99, the pool alone.
    // Under the old key ratchet() would have printed "222 -> 99, tightened": a redefinition presented as
    // progress. Nothing improved. The measure now counts what its name says.
    //
    // IT RUNS BEFORE coverage-unexamined ON PURPOSE. A verdict with no search behind it LOWERS
    // coverage-unexamined and RAISES this. In the other order the lower floor would be recorded before this
    // threw, and reverting the verdict would then fail against a floor the revert cannot restore.
    const index = searchIndex()
    const anchored = (theorem: string) => { const r = index.get(theorem); return r !== undefined && r.found !== null }
    const unanchoredVerdicts = ATTRIBUTION_COVERAGE.filter((c) => !anchored(c.theorem))
    // A POOL DECLARATION THAT RECORDS ITS LOOKING IS NOT A BARE JUDGEMENT — AND THIS FILE ALREADY SAYS SO.
    //
    // `looked` exists for exactly this reason, in its own words twenty lines into PRIOR_ART_POOL: "A search
    // that comes back EMPTY moves a row to `claimed`, so requiring one here would move the very rows this
    // pool describes. What can be required is a record of the ATTEMPT." Then this line counted EVERY pool
    // row regardless of `looked`, so the anchor the type defines could never anchor anything.
    //
    // The consequence is measurable and total: PRIOR_ART_POOL now holds ZERO rows — thirty-eight lines of
    // comment describing audits of rows that no longer exist — because with this floor at 0 any declaration
    // breaks the gate on the next run. The pool is the only way a row can REST as a declared open frontier
    // rather than be forced to a verdict, and it was unreachable. A row with no literature behind it is not
    // a debt to be paid by claiming novelty; it is a frontier, and naming which kind of frontier is the
    // whole point of the pool.
    //
    // Bare declarations still count: no `looked`, or a `looked` that admits no search was run. Those are the
    // hand marks this floor exists to catch, and prior-art.unbounded-unsearched ratchets them down besides.
    const looked = (d: (typeof PRIOR_ART_POOL)[number]) => (d.looked ?? '').trim()
    const unanchoredPool = PRIOR_ART_POOL.filter((d) => looked(d).length === 0 || /^NOT SEARCHED/.test(looked(d)))
    const unanchored = unanchoredPool.length + unanchoredVerdicts.length
    console.log(`  hand marks with no search on record: ${unanchored} (${unanchoredPool.length} of ${PRIOR_ART_POOL.length} pool declarations carry no record of looking + ${unanchoredVerdicts.length} unanchored verdicts)`)
    console.log(`  ${decided('prior-art.unanchored-hand-marks', unanchored, { evidence: () => [...unanchoredPool.map((d) => `pool ${d.pool}, nothing recorded about looking: ${d.theorem}`), ...unanchoredVerdicts.map((c) => `coverage '${c.coverage}' with no search row whose citation it could be judging: ${c.theorem}`)] })}`)
    const examined = new Set(coverage.map((c) => c.theorem))
    console.log(ratchet('prior-art.coverage-unexamined', l.attributed.length - coverage.length, { evidence: () => l.attributed.filter((n) => !examined.has(n)).map((n) => `no coverage verdict: ${n}`) }))

    // WHAT THE ATTRIBUTED BUCKET IS ACTUALLY MADE OF. Its label says prior art EXISTS, and only a
    // minority of it rests on a search. The rest matched the eponym-or-standards pattern: a word in the
    // row text, never a query. Those rows carry an honest citation — "named in the corpus registry,
    // citation not yet resolved to a DOI" — but the BUCKET is read as 421 results with prior art, and
    // that is a stronger statement than the citations support.
    //
    // This is the under-claim direction at scale. Claiming by silence puts a row in `claimed` with
    // nothing behind it; ATTRIBUTING BY COINCIDENCE puts a row in `attributed` with nothing behind it,
    // and the second is quieter because a citation stops anyone looking.
    const searchedNames = new Set(PRIOR_ART_SEARCHED.filter((r) => r.found !== null).map((r) => r.theorem))
    const bySearch = l.attributed.filter((n) => searchedNames.has(n)).length
    const byPattern = l.attributed.length - bySearch
    const selfRef = l.attributed.filter((n) => !searchedNames.has(n) && CORPUS_SUBJECT.test(n)).length
    console.log(`  of the ${l.attributed.length} attributed, by what put them there:`)
    console.log(`    by SEARCH  ${String(bySearch).padStart(4)}  a query was run and a citation recorded`)
    console.log(`    by PATTERN ${String(byPattern).padStart(4)}  an eponym or standards word appeared in the row text; no query was ever run`)
    console.log(`               of those, ~${selfRef} read as statements about THIS TREE — filed as prior-art-exists though no literature can restate them. HEURISTIC, and no row moves on it.`)
    console.log(ratchet('prior-art.attributed-by-pattern', byPattern, { evidence: () => l.attributed.filter((n) => !searchedNames.has(n)).map((n) => `by pattern, no query ever run: ${n}`) }))
    // THE REFINEMENT: of those pattern attributions, the ones whose only basis cannot establish prior art
    // at all — a prize, a unit, or the name of a field. Counted, not purged: freeing a row costs a search or
    // a declaration by this file's own law, so this is a floor that falls as they are searched.
    const nonResult = attributedOnANonResult()
    console.log(`  of the ${byPattern} pattern attributions, ${nonResult.length} rest ONLY on a prize, a unit or a bare technical term — a basis that cannot establish prior art`)
    for (const n of nonResult.slice(0, 4)) console.log(`      ${n.slice(0, 96)}`)
    console.log(ratchet('prior-art.attributed-on-a-non-result', nonResult.length, { evidence: () => nonResult }))

    if (staleCoverage.length) {
      throw new Error(
        `${staleCoverage.length} attribution-coverage declaration(s) name rows that are not attributed: ` +
        `${staleCoverage.map((c) => c.theorem).join(', ')}. Coverage describes a citation, so a row without one does not have it.`
      )
    }

    // A DECLARATION FOR A ROW THAT IS NO LONGER UNCLASSIFIED IS STALE, and a stale declaration is worse
    // than none: it describes a bucket the row has left. Same rule the deposits ledger holds.
    if (stale.length) {
      throw new Error(
        `${stale.length} prior-art pool declaration(s) name rows that are no longer unclassified: ` +
        `${stale.map((d) => `${d.theorem}${registryNames.has(d.theorem) ? '' : ' [NOT IN THE REGISTRY AT ALL]'}`).join(', ')}. ` +
        `A row that has been attributed or claimed does not need a pool — and a row marked NOT IN THE REGISTRY was DELETED, ` +
        `so its declaration now describes nothing. The message used to say only the first thing, which misdiagnosed every ` +
        `deletion as a promotion.`
      )
    }
    if (l.attributed.length + l.claimed.length + l.unclassified.length !== l.total) {
      throw new Error('the buckets do not partition the registry — every atom must fall in exactly one')
    }
    // HAND MARKS IN TOTAL — reported, NOT ratcheted. This was prior-art.marks-decided-by-hand until it was
    // measured blocking every search that found prior art; prior-art.unanchored-hand-marks, above, is the
    // floor that replaced it. The total is still printed so the exposure stays visible. Correct research
    // raises it — one verdict per attributing search — and that is the price of attribution, not a defect.
    const handMarks = PRIOR_ART_POOL.length + ATTRIBUTION_COVERAGE.length
    const computedBuckets = l.attributed.length + l.claimed.length + l.unclassified.length
    console.log(`  AI-DECIDED vs COMPUTED — ${handMarks} hand-typed marks (${PRIOR_ART_POOL.length} pool declarations + ${ATTRIBUTION_COVERAGE.length} coverage verdicts)`)
    console.log(`                           against ${computedBuckets} rows whose bucket is DERIVED and reproduces without the author`)
    console.log(`                           ${ATTRIBUTION_COVERAGE.length - unanchoredVerdicts.length} verdicts stand on a search on record, ${unanchoredVerdicts.length} do not — REPORT, not a floor`)

    // EVERY UNBOUNDED DECLARATION MUST SAY WHAT WAS LOOKED FOR. It asserts that no literature can restate
    // the row, and that is the one claim in this file nothing could previously check.
    const unboundedNoLook = PRIOR_ART_POOL.filter((d) => d.pool === 'unbounded' && !(d.looked ?? '').trim())
    if (unboundedNoLook.length) {
      throw new Error(
        `${unboundedNoLook.length} unbounded declaration(s) record no attempt to look: ` +
        `${unboundedNoLook.map((d) => d.theorem).join(' · ')}. Unbounded says NO LITERATURE CAN RESTATE THIS — ` +
        `the strongest claim in this ledger — so it must at least name the search that was tried, or admit none was.`
      )
    }
    const unsearchedUnbounded = PRIOR_ART_POOL.filter(
      (d) => d.pool === 'unbounded' && /^NOT SEARCHED/.test((d.looked ?? '').trim()),
    ).length
    console.log(`  of the ${PRIOR_ART_POOL.filter((d) => d.pool === 'unbounded').length} unbounded declarations, ${unsearchedUnbounded} rest on READING ALONE — no query was run`)
    console.log(`  ${decided('prior-art.unbounded-unsearched', unsearchedUnbounded, { evidence: () => PRIOR_ART_POOL.filter((d) => d.pool === 'unbounded' && /^NOT SEARCHED/.test((d.looked ?? '').trim())).map((d) => `unbounded on reading alone: ${d.theorem}`) })}`)

    const poolSeen = new Map<string, string[]>()
    for (const d of PRIOR_ART_POOL) {
      if (!poolSeen.has(d.theorem)) poolSeen.set(d.theorem, [])
      poolSeen.get(d.theorem)!.push(d.pool)
    }
    const poolDuplicates = [...poolSeen.entries()].filter(([, pools]) => pools.length > 1)
    if (poolDuplicates.length) {
      throw new Error(
        `${poolDuplicates.length} theorem(s) carry MORE THAN ONE pool declaration: ` +
        `${poolDuplicates.map(([t, pools]) => `${t} [${pools.join(', ')}]`).join(' · ')}. ` +
        `A row belongs to one pool; two declarations can disagree and the split count silently follows whichever ` +
        `the reducer reaches last.`
      )
    }

    const searchKeys = new Map<string, number>()
    for (const r of PRIOR_ART_SEARCHED) {
      const key = `${r.theorem}::${r.leanFile ?? ''}`
      searchKeys.set(key, (searchKeys.get(key) ?? 0) + 1)
    }
    const duplicated = [...searchKeys.entries()].filter(([, n]) => n > 1).map(([k]) => k.replace(/::$/, ''))
    if (duplicated.length) {
      throw new Error(
        `${duplicated.length} theorem(s) carry MORE THAN ONE search row at the same scope: ${duplicated.join(' · ')}. ` +
        `The ledger keys by theorem, so the later row silently replaces the earlier and one of the two citations ` +
        `is in force while the other is dead text. Keep the better row and delete the other, or scope them by leanFile ` +
        `if they are genuinely different statements sharing a title.`
      )
    }

    const unsearched = l.claimed.filter((name) => !PRIOR_ART_SEARCHED.some((r) => r.theorem === name && r.found === null))
    if (unsearched.length) throw new Error(`${unsearched.length} claimed row(s) name no search: ${unsearched.slice(0, 5).join(' · ')}`)
    // ZERO CLAIMS IS NOT FULL ATTRIBUTION, and printing the count alone would imply it was. Most of
    // what this corpus attributes predates the DOI system entirely — Glagolitic 862, the I Ching, the
    // Ifá odu — so "every theorem has registered prior art" is not merely unproven, it is impossible.
    // The count and the caveat are emitted together so neither can be quoted without the other.
    console.log(`  claimed=${l.claimed.length} does NOT mean everything here has a known author: ${l.unclassified.length} rows have had no search, and much of what IS attributed predates the DOI system`)
    const unaddressed = citationsWithoutAnAddress()
    console.log(`  citations that resolve to nothing: ${unaddressed.length} of ${PRIOR_ART_SEARCHED.filter((r) => typeof r.found === 'string').length} — a DOI or URL is the difference between a claim and a check`)
    for (const u of unaddressed.slice(0, 6)) console.log(`    ${u.theorem.slice(0, 78)}`)
    // A THEOREM WITH NO ALGEBRAIC FORM CANNOT BE CROSS-FORMULATED, WHICH IS WHY THIS IS COUNTED HERE.
    // Every cross-formula registered in this corpus was findable because BOTH sides carried symbols:
    // Hardy-Weinberg against mass action, the merger rule against the heterozygote term, Euler-Lotka
    // against a bond's yield, Euclid's recursion against six disciplines at once. A row whose claim lives
    // only in prose can be read and agreed with, and it cannot be matched to another field's identity,
    // because there is nothing to match — matching is done on the symbols, not on the sentence.
    //
    // 729 of 960 registered rows are in that state. The count is a floor that falls as rows are given the
    // form that makes them comparable; it is never a demand to invent one, because a row whose subject has
    // no algebraic content should stay prose rather than acquire decorative notation.
    const withAlgebra = (THEOREM_ATOM_SEED as readonly { theorem?: string; algebraicStatement?: string }[])
    const mute = withAlgebra.filter((r) => !r.algebraicStatement || r.algebraicStatement.trim() === '')
    // THIS COUNT IS OF THE SEED FILE, AND IT OVERSTATES WHAT CANNOT BE CROSS-FORMULATED.
    // A row carries no algebra of its own, and a sealed Lean theorem may still state it: LEAN_SEALED_REGISTRY
    // maps the claim's own title to the theorems that decide it, and each carries the proposition the kernel
    // checked. Measured 2026-12-24: 36 of these rows are stated by such a theorem, so what no source states
    // anywhere is 485, which verify:algebra holds under algebra.rows-no-source-states. Both are kept and both
    // are true: this one says how many rows carry no algebra beside them, that one how many have none to find.
    // Neither is relaxed to make the other fall.
    console.log(`  of those, a sealed Lean theorem states ${mute.length - 485}; what no source states anywhere is 485 — npm run verify:algebra`)
    console.log(ratchet('theorems.without-algebraic-statement', mute.length, {
      law: 'a claim stated only in prose cannot be matched against another domain, because cross-formulation is performed on symbols — so a row without an algebraic form is unreachable by the mechanism that finds identities',
      evidence: () => mute.map((r) => String(r.theorem ?? '(unnamed)')),
    }))
    console.log(decided('prior-art.citation-unaddressed', unaddressed.length, { law: 'a citation that resolves to nothing cannot be opened, so it is a claim about the literature rather than a reference to it', evidence: () => unaddressed.map((u) => `no DOI and no URL, so nothing to open: ${u.theorem} → ${u.found.slice(0, 110)}`) }))
    // A GAP IS AN UNCLASSIFIED ROW NOBODY HAS CHARACTERISED. A DECLARED FRONTIER IS NOT A GAP.
    //
    // `prior-art.unclassified` ratcheted the WHOLE bucket at a floor of 0, and that floor produced the
    // inversion this file names forty lines up: "A prior-art ledger that pays out for claiming novelty
    // and blocks attribution is inverted at the root." For a row with no literature behind it, the only
    // move that cleared the old floor was `found: null` — which this ledger reads as CLAIMING novelty
    // over the expression. Declaring the row as a frontier, with a record of what was looked at, did
    // not help. So the floor rewarded claiming and penalised honest resting, on exactly the rows the
    // pool's own description calls "the correct resting state".
    //
    // NEW KEY, NOT A TIGHTENED OLD ONE — the law this file states for itself. The old key is retired
    // rather than redefined, because redefining it would have printed "17 -> 0, tightened" over work
    // that did not do what the number would claim. What actually happened is measured and separate:
    // seventeen rows were searched on 2026-09-20, fifteen moved (attributed on a cited address), and
    // TWO were declared in PRIOR_ART_POOL as frontiers with their queries on record.
    //
    // This is not a loosening. A new unclassified row still raises this count; the only ways down are
    // to search it and move it, or to declare it and say what you looked at. What is no longer
    // available is leaving it, and what is no longer rewarded is claiming it.
    const undeclaredGaps = l.unclassified.filter((n) => !PRIOR_ART_POOL.some((d) => d.theorem === n))
    console.log(`  unclassified rows that are GAPS (no pool declaration): ${undeclaredGaps.length} of ${l.unclassified.length} — the rest are declared frontiers`)
    console.log(decided('prior-art.unclassified-undeclared', undeclaredGaps.length, { evidence: () => undeclaredGaps.map((n) => `unclassified and undeclared — neither searched into a bucket nor declared as a frontier: ${n}`) }))
  })
}
