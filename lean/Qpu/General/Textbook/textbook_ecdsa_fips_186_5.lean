
/-- ECDSA, as NIST FIPS 186-5 §6 specifies it, signs with two values of the order's byte length, so a signature is 64 bytes on P-256, 96 on P-384 and 132 on P-521, whose 521 bits fill 66 bytes. -/
theorem textbook_ecdsa_fips_186_5 : 2 * 32 = 64 ∧ 2 * 48 = 96 ∧ 2 * 66 = 132 ∧ 521 + 7 = 8 * 66 := by decide
