
/-- the converse of textbook_monotonic_tick, proved. From Mathlib's `tsub_add_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: metrics-served-calls) -/
@[reflection] theorem textbook_monotonic_tick_converse (started ended : Nat) : (ended - started + started = ended) → (started ≤ ended) :=
  fun hc => tsub_add_cancel_iff_le.mp hc
