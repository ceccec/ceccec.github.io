import Qpu.General.MlKem.q

/-- exponential smoothing weighs a time a/q and the level (q − a)/q, the weights summing to q, so equal recorded times x forecast exactly x: a·x + (q − a)·x = q·x. From Mathlib's `add_mul`, `add_tsub_cancel_of_le`, `Distrib.rightDistribClass`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub` (examples: repository-status-eta, repository-status-forecast) -/
theorem textbook_eta_from_receipts (a q x : Nat) (h : a ≤ q) : a * x + (q - a) * x = q * x := by
  rw [← add_mul, add_tsub_cancel_of_le h]
