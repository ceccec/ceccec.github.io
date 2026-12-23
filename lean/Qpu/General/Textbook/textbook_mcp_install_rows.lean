import Qpu.Information.Qubit.held

/-- installing a server adds at most one row to the tenant's mcps: the rows held are at most one more, and one row added then taken away is the rows held. From Mathlib's `le_self_add`, `add_tsub_cancel_right`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: extend-install) -/
theorem textbook_mcp_install_rows (held : ℕ) : held ≤ held + 1 ∧ held + 1 - 1 = held :=
  ⟨le_self_add, add_tsub_cancel_right held 1⟩
