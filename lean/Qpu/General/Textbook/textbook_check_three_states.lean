
/-- checks partitioned into passed, contradicted and missing leave, once the missing are removed, exactly the decided ones, and a pass is among them. From Mathlib's `add_tsub_cancel_right` and `le_self_add`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instCanonicallyOrderedAdd` (examples: verify-neighbours-asserted, verify-neighbours-witnessed, verify-neighbours-contradicted, seal-artifacts-digest-alone) -/
theorem textbook_check_three_states (passed contradicted missing total : Nat) (h : passed + contradicted + missing = total) :
  total - missing = passed + contradicted ∧ passed ≤ total - missing := by
  subst h
  rw [add_tsub_cancel_right]
  exact ⟨rfl, le_self_add⟩
