
/-- the converse of textbook_royalty_conserved, proved. From Mathlib's `le_self_add`, `Nat.instCanonicallyOrderedAdd`, `add_tsub_cancel_left`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: stripe-royalty, stripe-royalty-escrow) -/
@[reflection] theorem textbook_royalty_conserved_converse (f p x : Nat) : (p + x = f ∧ f - p - x = 0) → (p ≤ f) ∧ (x = f - p) :=
  fun hc => ⟨hc.1 ▸ le_self_add, (add_tsub_cancel_left p x).symm.trans (congrArg (· - p) hc.1)⟩
