
/-- the tokens saved and the tokens kept make the whole list: (full − kept) + kept = full whenever kept ≤ full. From Mathlib's `tsub_add_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub` (examples: extend-out-balanced) -/
theorem textbook_context_balanced (full kept : Nat) (h : kept ≤ full) : full - kept + kept = full := tsub_add_cancel_of_le h
