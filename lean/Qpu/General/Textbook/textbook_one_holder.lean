import Qpu.General.MlDsa.k

/-- k copies folded into one holder leave one: k − (k − 1) = 1 for k ≥ 1. From Mathlib's `tsub_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le` (examples: audit-shapes-one-holder) -/
theorem textbook_one_holder (k : Nat) (h : 1 ≤ k) : k - (k - 1) = 1 := tsub_tsub_cancel_of_le h
