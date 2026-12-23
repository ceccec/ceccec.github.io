import Qpu.General.MlDsa.k

/-- a string of m · k bits is m chunks of k bits, the same 2^(mk) values (FIPS 180-4: a SHA-256 digest of 256 bits is 32 bytes of 8 and 64 hexadecimal characters of 4; a 512-bit block is sixteen 32-bit words). From Mathlib's `Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `pow_mul'` (examples: seal-block-sha256) -/
theorem textbook_sha256_fips_180_4 (m k : Nat) : Fintype.card (Fin (m * k) → Bool) = Fintype.card (Fin m → Fin k → Bool) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin, pow_mul']
