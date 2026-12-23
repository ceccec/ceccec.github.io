
/-- the neuroscience bridge σ_d(x) = d − x is an involution on 0..d: σ_d(σ_d(x)) = x, σ_d³ = σ_d, and the two sides sum to the whole, (d − x) + x = d. From Mathlib's `tsub_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le` and `tsub_add_cancel_of_le` (examples: clay-reflection) -/
theorem textbook_mind_sigma (d x : ℕ) (h : x ≤ d) : d - (d - x) = x ∧ d - (d - (d - x)) = d - x ∧ (d - x) + x = d := by
  refine ⟨tsub_tsub_cancel_of_le h, ?_, tsub_add_cancel_of_le h⟩
  rw [tsub_tsub_cancel_of_le h]
