
/-- ISO 22739:2024 3.69 orphan block: of confirmed blocks, the orphans and the still-confirmed partition the same count — (confirmed − orphans) + orphans = confirmed. From Mathlib's `tsub_add_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: verify-iso-22739-terms-read) -/
theorem textbook_iso_22739_orphan_blocks (confirmed orphans : ℕ) (h : orphans ≤ confirmed) : (confirmed - orphans) + orphans = confirmed := tsub_add_cancel_of_le h
