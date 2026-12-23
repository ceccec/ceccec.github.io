
/-- the converse of textbook_programs_partition, proved. From Mathlib's `add_tsub_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: audit-programs) -/
@[reflection] theorem textbook_programs_partition_converse (programs files : Nat) : (programs + (files - programs) = files) → (programs ≤ files) :=
  fun hc => add_tsub_cancel_iff_le.mp hc
