
/-- the tree's own tools plus the one door the docs add, less the tree's own, is that one door, whatever the number of tools. From Mathlib's `add_tsub_cancel_left`, through the instances `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: extend-in-docs) -/
theorem textbook_extend_inward (mine : Nat) : mine + 1 - mine = 1 := add_tsub_cancel_left mine 1
