import Qpu.General.Lattice.n

/-- the Clay rosetta: the tree seeds a value by its digital root, n ≡ the sum of its decimal digits mod 9, and the unit by its last digit in ZMod 10, where σ₁₀ cancels, x + (−x) = 0; the two name the same seed only when n mod 9 and n mod 10 agree (3432: 3 against 2), a difference of convention, never of error. From Mathlib's `Nat.modEq_nine_digits_sum` and `add_neg_cancel` (examples: clay-rosetta) -/
theorem textbook_rosetta_conventions (n : Nat) : n ≡ (Nat.digits 10 n).sum [MOD 9] ∧ (n : ZMod 10) + -(n : ZMod 10) = 0 :=
  ⟨Nat.modEq_nine_digits_sum n, add_neg_cancel _⟩
