
/-- the converse of textbook_context_balanced, proved. From Mathlib's `tsub_add_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: extend-out-balanced) -/
@[reflection] theorem textbook_context_balanced_converse (full kept : Nat) : (full - kept + kept = full) → (kept ≤ full) :=
  fun hc => tsub_add_cancel_iff_le.mp hc
