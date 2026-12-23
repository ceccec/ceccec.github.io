import Qpu.General.Textbook.textbook_qfs_txg

/-- textbook_qfs_txg reflected by its shape -/
@[reflection] theorem textbook_qfs_txg_reflected (group : Fin 64) : group.val + 1 > group.val :=
  textbook_qfs_txg group
