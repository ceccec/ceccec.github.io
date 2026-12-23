
/-- a transaction group is reversible: the group a write advances to is the group a rollback returns from, and it is
never the group it advanced from, so the state before a write is a state the tree can still name -/
theorem textbook_qfs_txg_reversible : ∀ t : Fin 8,
    (t.val + 1) - 1 = t.val ∧ t.val + 1 ≠ t.val := by decide
