
/-- SHA-3, as NIST FIPS 202 §6.1 specifies it, leaves a sponge of 1600 bits a capacity of twice the digest, so SHA3-224 absorbs at a rate of 1152 bits and SHA3-384 at 832 bits. -/
theorem textbook_sha3_rates_fips_202 : 1600 - 448 = 1152 ∧ 448 = 2 * 224 ∧ 1600 - 768 = 832 ∧ 768 = 2 * 384 := by decide
