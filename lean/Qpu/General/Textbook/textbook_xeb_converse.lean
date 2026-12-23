
/-- the converse of textbook_xeb, proved. From Mathlib's `add_lt_add_iff_left`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `contravariant_lt_of_covariant_le`, `Nat.instAtLeastTwoHAddOfNat` and `two_mul` (examples: algorithm-xeb) -/
@[reflection] theorem textbook_xeb_converse (D : Nat) : (D + 1 < 2 * D ∧ D < D + 1) → (1 < D) :=
  fun hc => (add_lt_add_iff_left D).mp (two_mul D ▸ hc.1)
