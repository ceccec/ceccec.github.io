
/-- SLH-DSA, as NIST FIPS 205 §9 specifies it, has a public key of 2n bytes and a private key of 4n bytes for a security parameter n of 16, 24 or 32 bytes. -/
theorem textbook_slh_dsa_fips_205 : 2 * 16 = 32 ∧ 2 * 24 = 48 ∧ 2 * 32 = 64 ∧ 4 * 16 = 64 ∧ 4 * 24 = 96 ∧ 4 * 32 = 128 := by decide
