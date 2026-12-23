
/-- the hand-written theorems and the generated lemmas, less the generated, are the hand-written: nothing is lost. From Mathlib's `add_tsub_cancel_right`, through the instances `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: textbook-theorems-served, metrics-live) -/
theorem textbook_lean_served_whole (hand generated : Nat) : hand + generated - generated = hand := add_tsub_cancel_right hand generated
