import Qpu.General.Lattice.n

/-- n hex characters hold 2^(4n) values, so a 256-bit SHA-256 digest is written as 64 hex characters. From Mathlib's `Fintype.card_fun`, `Fintype.card_fin` and `pow_mul` (examples: algorithm-factor-order-composite, algorithm-impossible-decode-wrong-witness, algorithm-factor-test-integer) -/
theorem textbook_receipt_binds_sha256 (n : ℕ) : Fintype.card (Fin n → Fin (2 ^ 4)) = 2 ^ (4 * n) := by
  rw [Fintype.card_fun, Fintype.card_fin, Fintype.card_fin, pow_mul]
