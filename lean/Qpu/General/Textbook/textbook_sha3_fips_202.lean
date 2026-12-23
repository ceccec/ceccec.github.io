
/-- FIPS 202 §5.2 and §6.1: KECCAK[c] = SPONGE[KECCAK-p[1600, 24], pad10*1, 1600 − c], SHA3-256(M) = KECCAK[512](M || 01, 256) and SHA3-512(M) = KECCAK[1024](M || 01, 512): the capacity is twice the digest and the rate the rest of the 1600-bit state, 1088 and 576 bits; the seal tool computes both with sha3 (examples: seal-block-sha3) -/
theorem textbook_sha3_fips_202 : 1600 - 512 = 1088 ∧ 512 = 2 * 256 ∧ 1600 - 1024 = 576 ∧ 1024 = 2 * 512 := by decide
