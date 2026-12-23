import Qpu.General.Lattice.n

/-- n bytes hold 2^(8n) values: 32 bytes, 256 bits, hold the 2²⁵⁵ − 19 field elements of X25519, Curve25519 as NIST SP 800-186 §3.2.2 specifies it. From Mathlib's `Fintype.card_fun`, `Fintype.card_fin` and `pow_mul` (examples: seal-x25519) -/
theorem textbook_x25519_sizes (n : ℕ) : Fintype.card (Fin n → Fin (2 ^ 8)) = 2 ^ (8 * n) := by
  rw [Fintype.card_fun, Fintype.card_fin, Fintype.card_fin, pow_mul]
