
/-- SHA-2, as NIST FIPS 180-4 §1 and §5 specify it, gives digests of 224, 256, 384 and 512 bits, which are 28, 32, 48 and 64 bytes, over blocks of 512 bits for the 224- and 256-bit digests and 1024 bits for the 384- and 512-bit digests (examples: seal-fips180, seal-fips180-empty). -/
theorem textbook_sha2_fips_180_4 : 8 * 28 = 224 ∧ 8 * 32 = 256 ∧ 8 * 48 = 384 ∧ 8 * 64 = 512 ∧ 8 * 64 = 512 ∧ 8 * 128 = 1024 := by decide
