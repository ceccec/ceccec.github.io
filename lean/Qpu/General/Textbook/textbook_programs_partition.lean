
/-- the programs and the leads partition the files: p + (f − p) = f when p ≤ f. From Mathlib's `add_tsub_cancel_of_le`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: audit-programs) -/
theorem textbook_programs_partition (programs files : Nat) (h : programs ≤ files) : programs + (files - programs) = files := add_tsub_cancel_of_le h
