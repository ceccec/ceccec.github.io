
/-- every penalty opened is either cleared or still open: with truncated subtraction (ℕ among its models), when the cleared and the open make the opened, the open count is the opened less the cleared. From Mathlib's `add_tsub_cancel_left` (examples: none yet) -/
theorem textbook_penalty_conserved {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α]
    [AddLeftReflectLE α] (opened cleared openNow : α) (h : cleared + openNow = opened) : opened - cleared = openNow := by
  rw [← h]; exact add_tsub_cancel_left cleared openNow
