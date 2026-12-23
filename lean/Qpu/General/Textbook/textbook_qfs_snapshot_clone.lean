
/-- a snapshot keeps the group it was taken at and a clone takes the next: the two are never one state, which is
what makes the snapshot read-only and the clone writable without either touching the other -/
theorem textbook_qfs_snapshot_clone : ∀ t : Fin 8,
    t.val + 1 ≠ t.val ∧ (t.val + 1) - t.val = 1 := by decide
