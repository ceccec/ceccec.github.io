
/-- a quota is the ledger read over space: the overdraft is zero exactly while a dataset and its descendants stay
inside what the quota allows, and posting the allowance over the consumption leaves the greater of the two, so no
second counter is needed beside the books to say whether a dataset is over its limit -/
theorem textbook_qfs_quota_ledger : ∀ whole quota : Fin 8,
    (whole.val ≤ quota.val ↔ whole.val - quota.val = 0) ∧
    whole.val + (quota.val - whole.val) = max whole.val quota.val := by decide
