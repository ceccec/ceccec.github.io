
/-- the converse of textbook_claim_prove_involution, proved. From Mathlib's `min_eq_right_iff`, `tsub_tsub_eq_min`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: clay-reflection) -/
@[reflection] theorem textbook_claim_prove_involution_converse (d x : Nat) : (d - (d - x) = x ∧ x * 1 = x ∧ x * 0 = 0 ∧ (d - x) + x = d) → (x ≤ d) :=
  fun hc => min_eq_right_iff.mp ((tsub_tsub_eq_min d x).symm.trans hc.1)
