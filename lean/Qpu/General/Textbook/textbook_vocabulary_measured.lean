
/-- every term of a locale's vocabulary is known or missing, so the missing and the known make the terms whatever the vocabulary has grown to. From Mathlib's `tsub_add_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: translate-coverage) -/
theorem textbook_vocabulary_measured (terms known : ℕ) (h : known ≤ terms) : terms - known + known = terms := tsub_add_cancel_of_le h
