
/-- Ed448, as NIST FIPS 186-5 §7 specifies it, has a public key of 57 bytes, 456 bits, one byte past the 448-bit field, and a signature of two such values, 114 bytes. -/
theorem textbook_ed448_fips_186_5 : 2 * 57 = 114 ∧ 57 * 8 = 456 ∧ 456 = 448 + 8 := by decide
