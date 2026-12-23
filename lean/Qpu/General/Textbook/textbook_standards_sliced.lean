
/-- the covered and the uncovered make the standards: with truncated subtraction (ℕ among its models), when c + u is the total, the total less u is c. From Mathlib's `add_tsub_cancel_right` (examples: standards-validate, textbook-education) -/
theorem textbook_standards_sliced {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α]
    [AddLeftReflectLE α] (covered uncovered total : α) (h : covered + uncovered = total) : total - uncovered = covered := by
  rw [← h]; exact add_tsub_cancel_right covered uncovered
