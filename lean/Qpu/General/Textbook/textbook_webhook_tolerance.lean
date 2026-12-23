
/-- a signature checked at time c is within the tolerance τ of its signing time s exactly when c ≤ s + τ: under truncated subtraction (ℕ among its models) c − s ≤ τ ↔ c ≤ s + τ (signed at 1700000000, checked 100 seconds later, within 300). From Mathlib's `tsub_le_iff_left` (examples: stripe-webhook) -/
theorem textbook_webhook_tolerance {α : Type*} [Preorder α] [AddCommSemigroup α] [Sub α] [OrderedSub α]
    (signed checked tol : α) : checked - signed ≤ tol ↔ checked ≤ signed + tol :=
  tsub_le_iff_left
