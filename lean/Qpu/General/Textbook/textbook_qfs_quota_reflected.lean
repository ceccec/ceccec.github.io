import Qpu.General.Textbook.textbook_qfs_quota

/-- textbook_qfs_quota reflected by its shape -/
@[reflection] theorem textbook_qfs_quota_reflected (own below limit : Fin 8) :
    ¬ (own.val ≤ limit.val) → ¬ (own.val + below.val ≤ limit.val) :=
  fun hc hh => hc (textbook_qfs_quota own below limit hh)
