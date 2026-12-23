
/-- an address and its σ mirror sum to the all-f word: x + (m − x) = m for every x ≤ m (0x70a13419 + 0x8f5ecbe6 = 0xffffffff). From Mathlib's `add_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: verify-seal-and-content) -/
theorem textbook_seal_and_content_decided (m x : ℕ) (h : x ≤ m) : x + (m - x) = m := add_tsub_cancel_of_le h
