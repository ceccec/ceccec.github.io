
/-- the declarations fixed and those left as leads make the findings: f + (n − f) = n when f ≤ n. From Mathlib's `add_tsub_cancel_of_le`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: audit-dead) -/
theorem textbook_dead_removed (fixed found : Nat) (h : fixed ≤ found) : fixed + (found - fixed) = found := add_tsub_cancel_of_le h
