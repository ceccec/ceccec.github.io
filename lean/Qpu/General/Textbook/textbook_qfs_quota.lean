
/-- a quota counts a handle and everything under it, a refquota the handle alone: what passes the first passes the
second, so the two are different limits and a breach of one is not a breach of the other -/
theorem textbook_qfs_quota : ∀ own below limit : Fin 8,
    (own.val + below.val ≤ limit.val) → own.val ≤ limit.val := by decide
