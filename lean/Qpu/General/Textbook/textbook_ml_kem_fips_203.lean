
/-- ML-KEM, as NIST FIPS 203 §8 specifies it, has the modulus 3329 = 13 · 256 + 1 and an encapsulation key of 384k + 32 bytes: 800, 1184 and 1568 bytes for k of 2, 3 and 4. -/
theorem textbook_ml_kem_fips_203 : 384 * 2 + 32 = 800 ∧ 384 * 3 + 32 = 1184 ∧ 384 * 4 + 32 = 1568 ∧ 3329 = 13 * 256 + 1 := by decide
