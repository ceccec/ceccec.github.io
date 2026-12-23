import Qpu.General.Lattice.n

/-- a filtered stream keeps f of its n rows and drops the rest: the stream less the dropped is the kept, whatever the hexes. From Mathlib's `tsub_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd` and `contravariant_lt_of_covariant_le` (examples: fold-stream) -/
theorem textbook_stream_filter (n f : ℕ) (h : f ≤ n) : n - (n - f) = f := tsub_tsub_cancel_of_le h
