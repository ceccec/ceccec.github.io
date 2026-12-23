import Qpu.General.Lattice.n

/-- a signature made of two values of n bytes each, (R, S), is 2 · n bytes: |A ⊕ A| = 2|A| (Ed25519 as FIPS 186-5 §7 specifies it: a 32-byte public key, a 64-byte signature). From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` (examples: seal-ed25519) -/
theorem textbook_ed25519_sizes (n : Nat) : Fintype.card (Fin n ⊕ Fin n) = 2 * n := by
  rw [Fintype.card_sum, Fintype.card_fin, Nat.two_mul]
