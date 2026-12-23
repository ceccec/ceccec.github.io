
/-- a hook never does more work than its inputs force: with truncated subtraction (ℕ among its models), when the steps run are at most the changed and the uncacheable, the cacheable steps run are at most the changed, r ≤ c + u gives r − u ≤ c. From Mathlib's `tsub_le_iff_right` (examples: repository-steps-reused, repository-steps-changed) -/
theorem textbook_hook_steps_monotone {α : Type*} [LE α] [Add α] [Sub α] [OrderedSub α] (run changed uncacheable : α)
    (h : run ≤ changed + uncacheable) : run - uncacheable ≤ changed :=
  tsub_le_iff_right.mpr h
