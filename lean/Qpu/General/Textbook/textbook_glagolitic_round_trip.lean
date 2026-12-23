
/-- a hex digit above nine is spoken as Ⰺ (ten) and a unit and read back by adding them: 10 + (d − 10) = d for every d ≥ 10, so every hex digit returns as itself (eleven to fifteen). From Mathlib's `add_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: fold-speak) -/
theorem textbook_glagolitic_round_trip (d : ℕ) (h : 10 ≤ d) : 10 + (d - 10) = d := add_tsub_cancel_of_le h
