
/-- the leads addressed and the leads not addressed, less the latter, are the addressed: a + u − u = a. From Mathlib's `add_tsub_cancel_right`, through the instances `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: leads-by-theorem) -/
theorem textbook_leads_addressed (a u : Nat) : a + u - u = a := add_tsub_cancel_right a u
