
/-- the errors left and the errors remedied make the errors: e − r + r = e when r ≤ e. From Mathlib's `tsub_add_cancel_of_le`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: audit-remedies) -/
theorem textbook_error_remedies (e r : Nat) (h : r ≤ e) : e - r + r = e := tsub_add_cancel_of_le h
