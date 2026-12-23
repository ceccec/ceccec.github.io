import Qpu.General.Textbook.textbook_qfs_quota_ledger

/-- textbook_qfs_quota_ledger reflected by its shape -/
@[reflection] theorem textbook_qfs_quota_ledger_reflected (whole quota : Fin 8) :
    (whole.val - quota.val = 0 ↔ whole.val ≤ quota.val) ∧
    (max whole.val quota.val = whole.val + (quota.val - whole.val)) :=
  ⟨(textbook_qfs_quota_ledger whole quota).1.symm, (textbook_qfs_quota_ledger whole quota).2.symm⟩
