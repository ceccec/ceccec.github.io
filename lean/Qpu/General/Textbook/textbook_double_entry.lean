
/-- when debits equal credits the journal nets to zero both ways: a number less itself is zero. From Mathlib's `tsub_self`, through the instances `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: stripe-ledger, compete-economics, verify-radar) -/
theorem textbook_double_entry (debits credits : Nat) (h : debits = credits) : debits - credits = 0 ∧ credits - debits = 0 := by
  subst h; exact ⟨tsub_self _, tsub_self _⟩
