
/-- the converse of textbook_machine_allow_list, proved. From Mathlib's `tsub_add_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-machine-actions, repository-machine-refused, repository-machine-push-unconfirmed, repository-machine-worktree-unconfirmed, repository-machine-tag-confirmed, repository-machine-commit-deferred) -/
@[reflection] theorem textbook_machine_allow_list_converse (asked allowed : Nat) : (asked - allowed + allowed = asked) → (allowed ≤ asked) :=
  fun hc => tsub_add_cancel_iff_le.mp hc
