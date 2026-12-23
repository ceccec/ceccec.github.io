
/-- the next time stamp is the last plus the period p, so their difference is the period (p = 60000 ms, a pulse a minute). From Mathlib's `add_tsub_cancel_left`, through the instances `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: none yet) -/
theorem textbook_beacon_period (t p : Nat) : t + p - t = p := add_tsub_cancel_left t p
