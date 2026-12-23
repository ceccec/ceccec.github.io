
/-- when nothing is carried, the next version plus the carried is the next version: zero is the additive identity. From Mathlib's `add_zero` (examples: repository-workflow) -/
theorem textbook_carry_release (version carried : Nat) (h : carried = 0) : version + 1 + carried = version + 1 := by
  rw [h, add_zero]
