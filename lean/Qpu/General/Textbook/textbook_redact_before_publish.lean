
/-- redact before publish: with truncated subtraction (ℕ among its models), when every leak is redacted none is left, l − l = 0. From Mathlib's `tsub_self` (examples: machine-redact) -/
theorem textbook_redact_before_publish {α : Type*} [AddCommMonoid α] [PartialOrder α] [CanonicallyOrderedAdd α]
    [Sub α] [OrderedSub α] (leaks redacted : α) (h : redacted = leaks) : leaks - redacted = 0 := by
  rw [h]; exact tsub_self leaks
