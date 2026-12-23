import Qpu.General.Lattice.n

/-- the reflection σₙ(x) = n − x is an involution on 0 to n and pairs x with n − x summing to n (σ₁₀: 3 + 7 = 6 + 4 = 9 + 1 = 2 + 8 = 10, fixed at 5); a bridge-strength statement, not a physics claim. From Mathlib's `tsub_tsub_cancel_of_le` and `add_tsub_cancel_of_le`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd` and `contravariant_lt_of_covariant_le` (examples: clay-reflection) -/
theorem textbook_thermal_time_sigma (n x : Nat) (h : x ≤ n) : n - (n - x) = x ∧ x + (n - x) = n :=
  ⟨tsub_tsub_cancel_of_le h, add_tsub_cancel_of_le h⟩
