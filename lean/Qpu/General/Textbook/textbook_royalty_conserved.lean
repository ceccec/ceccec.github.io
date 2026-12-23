
/-- royalty: shares paid p under the fee f and the remainder x = f − p make the fee exactly, p + x = f, and nothing is left, f − p − x = 0. From Mathlib's `add_tsub_cancel_of_le`, `tsub_self`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `Nat.instCanonicallyOrderedAdd` (examples: stripe-royalty, stripe-royalty-escrow) -/
theorem textbook_royalty_conserved (f p x : Nat) (hp : p ≤ f) (hx : x = f - p) : p + x = f ∧ f - p - x = 0 := by
  subst hx
  exact ⟨add_tsub_cancel_of_le hp, tsub_self _⟩
