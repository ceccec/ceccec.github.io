import Qpu.General.Lattice.n

/-- penalising then clearing leaves the open count as it was: (open + n) − n = open. From Mathlib's `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: repository-penalty-clear) -/
theorem textbook_penalty_clear_involution (opn n : Nat) : opn + n - n = opn := add_tsub_cancel_right opn n
