
/-- cross-entropy benchmarking: for D > 1, 2D > D + 1 > D, the inequality by which the random-circuit collision probability 2/(D + 1) exceeds the uniform 1/D (D = 16: 32 > 17 > 16). From Mathlib's `two_mul`, `add_lt_add_right`, `lt_add_one`, `Nat.instAtLeastTwoHAddOfNat`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instZeroLEOneClass` (examples: algorithm-xeb) -/
theorem textbook_xeb (D : Nat) (h : 1 < D) : D + 1 < 2 * D ∧ D < D + 1 := by
  rw [two_mul]
  exact ⟨add_lt_add_right h D, lt_add_one D⟩
