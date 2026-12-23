
/-- the converse of textbook_dead_removed, proved. From Mathlib's `add_tsub_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: audit-dead) -/
@[reflection] theorem textbook_dead_removed_converse (fixed found : Nat) : (fixed + (found - fixed) = found) → (fixed ≤ found) :=
  fun hc => add_tsub_cancel_iff_le.mp hc
