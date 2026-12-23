import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c

/-- items passed, missing or contradicted sum to the items, and the coins booked are the passed alone, so k + m + c = n and k ≤ n − m − c. From Mathlib's `tsub_tsub`, `add_assoc`, `add_tsub_cancel_right`, `le_of_eq`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `le_refl` (examples: stripe-mint-witnesses, stripe-idea-contribution, stripe-royalty-escrow, verify-witnesses-merge) -/
theorem textbook_witness_books_nothing (n p m c k : Nat) (h : p + m + c = n) (hk : k = p) : k + m + c = n ∧ k ≤ n - m - c := by
  subst hk
  refine ⟨h, ?_⟩
  rw [← h, tsub_tsub, add_assoc, add_tsub_cancel_right]
