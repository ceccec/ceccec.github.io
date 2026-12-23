import Qpu.Information.Qubit.held

/-- held plus missing are the kinds the Discovery documents define: with truncated subtraction (ℕ among its models), when h + m is the kinds, the kinds less the missing are the held. From Mathlib's `add_tsub_cancel_right` (examples: google-workspace-coverage) -/
theorem textbook_workspace_coverage {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α]
    [AddLeftReflectLE α] (held missing kinds : α) (h : held + missing = kinds) : kinds - missing = held := by
  rw [← h]; exact add_tsub_cancel_right held missing
