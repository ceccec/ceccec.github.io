import Qpu.Physics.Laureate.named

/-- the converse of textbook_skills_complete, proved. From Mathlib's `add_right_cancel`, `instIsRightCancelAddOfAddRightReflectLE`, `addRightReflectLE_of_addLeftReflectLE`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `add_tsub_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: textbook-scripts-skills) -/
@[reflection] theorem textbook_skills_complete_converse (boxes skilled terms named : Nat) : (skilled + 1 = boxes + 1 ∧ named + (terms - named) = terms) → (skilled = boxes) ∧ (named ≤ terms) :=
  fun hc => ⟨add_right_cancel hc.1, add_tsub_cancel_iff_le.mp hc.2⟩
