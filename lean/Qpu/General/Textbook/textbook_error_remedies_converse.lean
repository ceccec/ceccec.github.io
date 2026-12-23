
/-- the converse of textbook_error_remedies, proved. From Mathlib's `tsub_add_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: audit-remedies) -/
@[reflection] theorem textbook_error_remedies_converse (e r : Nat) : (e - r + r = e) → (r ≤ e) :=
  fun hc => tsub_add_cancel_iff_le.mp hc
