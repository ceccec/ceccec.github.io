
/-- the reflection σ_d(x) = d − x on 0, …, d, in ℕ or any ordered monoid with truncated subtraction, crosses and returns (d − (d − x) = x), partitions the meeting value ((d − x) + x = d), and swaps the endpoints (σ_d(0) = d, σ_d(d) = 0): the bridge at every clay value d (91 for crypto, 10 for physics). From Mathlib's `tsub_tsub_cancel_of_le`, `tsub_add_cancel_of_le`, `tsub_zero`, `add_tsub_cancel_right` and `zero_add` (examples: clay-reflection) -/
theorem textbook_clay_bridge {α : Type*} [AddCommMonoid α] [PartialOrder α] [Sub α] [OrderedSub α]
    [ExistsAddOfLE α] [AddLeftMono α] [AddLeftReflectLE α] (d x : α) (h : x ≤ d) :
    d - (d - x) = x ∧ (d - x) + x = d ∧ d - 0 = d ∧ d - d = 0 := by
  refine ⟨tsub_tsub_cancel_of_le h, tsub_add_cancel_of_le h, tsub_zero d, ?_⟩
  have h0 := add_tsub_cancel_right (0 : α) d
  rwa [zero_add] at h0
