import Qpu.General.Lattice.n

/-- each digit is linked to its reflection: for every d ≤ n, d + (n − d) = n and reflecting twice returns d (n = 10: 1↔9, 2↔8, 3↔7, 4↔6, 5 fixed). From Mathlib's `add_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `tsub_tsub_cancel_of_le`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd` and `contravariant_lt_of_covariant_le` (examples: clay-reflection) -/
theorem textbook_digit_reflection (n d : ℕ) (h : d ≤ n) : d + (n - d) = n ∧ n - (n - d) = d :=
  ⟨add_tsub_cancel_of_le h, tsub_tsub_cancel_of_le h⟩
