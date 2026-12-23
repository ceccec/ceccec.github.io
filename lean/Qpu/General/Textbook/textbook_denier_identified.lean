import Qpu.General.MachineLearning.ZeroShotLearning.code

/-- a denial's HTTP code at least 400 is recovered from its offset above 400: (code − 400) + 400 = code. From Mathlib's `tsub_add_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub` (examples: legal-court-denier) -/
theorem textbook_denier_identified (code : Nat) (h : 400 ≤ code) : code - 400 + 400 = code := tsub_add_cancel_of_le h
