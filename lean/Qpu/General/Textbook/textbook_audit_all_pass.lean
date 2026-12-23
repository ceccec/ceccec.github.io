
/-- the audit replays every check, passed or failed: when none fails every check passes, however many checks the tree has grown to. From Mathlib's `add_zero` (examples: audit-self) -/
theorem textbook_audit_all_pass (passed failed total : ℕ) (h : passed + failed = total) (h0 : failed = 0) : passed = total := by
  rw [← h, h0, add_zero]
