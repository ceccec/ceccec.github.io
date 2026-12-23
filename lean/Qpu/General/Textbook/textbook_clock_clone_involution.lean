
/-- the clock reflection σ_d(x) = d − x on a dial of d hours is its own inverse, reflect-then-restore returns x, reading and reflection make the dial, and the endpoints swap (σ(0) = d, σ(d) = 0; d = 12 with 3 ↔ 9 and 6 fixed). From Mathlib's `tsub_tsub_cancel_of_le`, `tsub_add_cancel_of_le`, `tsub_zero` and `tsub_self`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `Nat.instCanonicallyOrderedAdd` (examples: clay-reflection) -/
theorem textbook_clock_clone_involution (d x : Nat) (h : x ≤ d) :
  d - (d - x) = x ∧ (d - x) + x = d ∧ d - 0 = d ∧ d - d = 0 :=
  ⟨tsub_tsub_cancel_of_le h, tsub_add_cancel_of_le h, tsub_zero d, tsub_self d⟩
