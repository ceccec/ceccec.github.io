
/-- a call's duration is the later monotonic reading less the earlier and never negative: (ended − started) + started = ended. From Mathlib's `tsub_add_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub` (examples: metrics-served-calls) -/
theorem textbook_monotonic_tick (started ended : Nat) (h : started ≤ ended) : ended - started + started = ended := tsub_add_cancel_of_le h
