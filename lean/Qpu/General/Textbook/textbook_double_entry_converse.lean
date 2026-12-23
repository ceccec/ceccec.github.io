
/-- the converse of textbook_double_entry, proved. From Mathlib's `le_antisymm`, `tsub_eq_zero_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: stripe-ledger, compete-economics, verify-radar) -/
@[reflection] theorem textbook_double_entry_converse (debits credits : Nat) : (debits - credits = 0 ∧ credits - debits = 0) → (debits = credits) :=
  fun hc => le_antisymm (tsub_eq_zero_iff_le.mp hc.1) (tsub_eq_zero_iff_le.mp hc.2)
