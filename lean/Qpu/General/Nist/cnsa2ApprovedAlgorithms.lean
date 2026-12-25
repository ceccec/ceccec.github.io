
namespace Nist

/-- The CNSA 2.0 approved algorithm families, named as NSA names them.

    Read from the publication this tree pins at `.vitepress/data/cnsa-2.0.txt`: the CNSA 2.0 and Quantum Computing
    FAQ (U/OO/194427-22, PP-24-4014, December 2024 Ver. 2.1) and the advisory announcing the suite (PP-22-1338,
    SEP 2022 Ver. 1.0), whose Table I names LMS and XMSS for software and firmware updates (NIST SP 800-208),
    Table II AES at 256-bit keys (FIPS PUB 197) and SHA-384 or SHA-512 (FIPS PUB 180-4), and Table III
    CRYSTALS-Kyber and CRYSTALS-Dilithium at Level V, the names ML-KEM and ML-DSA carry today.

    Two entries were withdrawn on 2026-12-25, both because the publication does not carry them.

    SLH-DSA-256 is a NIST standard (FIPS 205) and psg.bg's slh door serves it — SLH-DSA-SHA2-256f, public key 64
    bytes, signature 49856, verified — but NSA's suite does not state it: a search of the pinned text for SLH,
    SPHINCS or FIPS 205 returns nothing. Served is not approved, and approved here means CNSA 2.0.

    HSS/LMS is now LMS, which is the name Table I uses: Leighton-Micali Signature (LMS). HSS is the hierarchical
    form that SP 800-208 defines over it, and NSA does not write it, so neither does this list. -/
def cnsa2ApprovedAlgorithms : List String :=
  [ "ML-KEM-1024", "ML-DSA-87", "LMS", "XMSS", "AES-256", "SHA-384", "SHA-512" ]



end Nist
