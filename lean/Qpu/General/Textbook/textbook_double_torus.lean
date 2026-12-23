import Qpu.General.Lattice.n

/-- every crossing is a finite step with always a next and one step back: n < n + 1 and n + 1 − 1 = n. From Mathlib's `lt_add_one` and `add_tsub_cancel_right`, `Nat.instZeroLEOneClass`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le` (examples: stripe-fusion, algorithm-factor-test-integer) -/
theorem textbook_double_torus (n : Nat) : n < n + 1 ∧ n + 1 - 1 = n := ⟨lt_add_one n, add_tsub_cancel_right n 1⟩
