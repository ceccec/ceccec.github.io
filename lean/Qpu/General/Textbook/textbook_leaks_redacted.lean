
/-- findLeaks: every leak found is redacted, so the found less the redacted are none, however many are found. From Mathlib's `tsub_self`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: audit-leaks, audit-leak-allowed) -/
theorem textbook_leaks_redacted (found redacted : ℕ) (h : redacted = found) : found - redacted = 0 := by
  rw [h, tsub_self]
