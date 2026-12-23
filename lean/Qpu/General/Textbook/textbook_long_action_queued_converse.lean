
/-- the converse of textbook_long_action_queued, proved. From Mathlib's `tsub_pos_iff_lt`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-machine-next-long) -/
@[reflection] theorem textbook_long_action_queued_converse (budget request : Nat) : (0 < budget - request) → (request < budget) :=
  fun hc => tsub_pos_iff_lt.mp hc
