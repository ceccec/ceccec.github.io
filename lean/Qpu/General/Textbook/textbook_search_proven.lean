
/-- when the proven and the unproven make the answers, the answers less the unproven are the proven. From Mathlib's `add_tsub_cancel_right`, through the instances `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: match-search, textbook-search-programs) -/
theorem textbook_search_proven (proven unproven total : Nat) (h : proven + unproven = total) : total - unproven = proven := by
  rw [← h]; exact add_tsub_cancel_right proven unproven
