
/-- σ_d(x) = d − x is an involution on 0, …, d under truncated subtraction (ℕ among its models): reflected twice it is x again (on a nibble d = 15), so every triangular witness maps back exactly to the UUID it witnesses. From Mathlib's `tsub_tsub_cancel_of_le` (examples: verify-witnesses, verify-witnesses-merge, verify-radar) -/
theorem textbook_sigma_involution {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α]
    [Sub α] [OrderedSub α] [AddLeftReflectLE α] (d x : α) (h : x ≤ d) : d - (d - x) = x := tsub_tsub_cancel_of_le h
