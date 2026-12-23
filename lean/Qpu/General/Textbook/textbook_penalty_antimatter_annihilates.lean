
/-- a gap and its antimatter annihilate: the line priced and reversed nets to zero, and only what stood beside it remains, t + p − t = p. From Mathlib's `add_tsub_cancel_left`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: repository-penalty-annihilate) -/
theorem textbook_penalty_antimatter_annihilates (t p : ℕ) : t + p - t = p := add_tsub_cancel_left t p
