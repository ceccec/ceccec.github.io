import Qpu.General.MlDsa.k

/-- the converse of textbook_one_holder, proved. From Mathlib's `tsub_lt_self_iff`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `tsub_pos_iff_lt`, `zero_lt_one` and `Nat.instZeroLEOneClass` (examples: audit-shapes-one-holder) -/
@[reflection] theorem textbook_one_holder_converse (k : Nat) : (k - (k - 1) = 1) → (1 ≤ k) :=
  fun hc => (tsub_lt_self_iff.mp (tsub_pos_iff_lt.mp (hc ▸ zero_lt_one))).1
