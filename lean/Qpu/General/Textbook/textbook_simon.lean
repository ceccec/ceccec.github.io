import Qpu.Processing.QuantumGate.H

/-- counting by the first isomorphism theorem: a homomorphism's kernel times its image is the whole group, so the strings y with y·s = 0 over GF(2), the kernel of y ↦ y·s for s ≠ 0, are half of all strings (00 and 11 of the 4 for s = 11). From Mathlib's `AddSubgroup.index_ker` and `AddSubgroup.card_mul_index` (examples: algorithm-simon) -/
theorem textbook_simon {G H : Type} [AddGroup G] [AddGroup H] (φ : G →+ H) : Nat.card φ.ker * Nat.card φ.range = Nat.card G := by
  rw [← AddSubgroup.index_ker, AddSubgroup.card_mul_index]
