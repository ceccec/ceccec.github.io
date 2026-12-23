import Qpu.General.MlKem.q

/-- a bit flip leaving probabilities p and q with p + q = 1 has purity p² + q² = 1 − 2pq (0.1² + 0.9² = 1 − 2 · 0.09 = 0.82). From Mathlib's `eq_sub_of_add_eq`, `add_right_comm`, `add_sq` and `one_pow`, `Nat.instAtLeastTwoHAddOfNat` (examples: circuit-bit-flip-noise) -/
theorem textbook_bit_flip_purity {R : Type} [CommRing R] (p q : R) (h : p + q = 1) : p ^ 2 + q ^ 2 = 1 - 2 * p * q :=
  eq_sub_of_add_eq (by rw [add_right_comm, ← add_sq, h, one_pow])
