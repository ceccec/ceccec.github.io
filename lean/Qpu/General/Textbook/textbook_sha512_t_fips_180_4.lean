
/-- SHA-512/t, as NIST FIPS 180-4 §5.3.6 specifies it, is SHA-512 cut to the first t bits: the 224- and 256-bit digests are 28 and 32 bytes, each shorter than the 512-bit output they are cut from. -/
theorem textbook_sha512_t_fips_180_4 : 8 * 28 = 224 ∧ 8 * 32 = 256 ∧ 224 < 512 ∧ 256 < 512 := by decide
