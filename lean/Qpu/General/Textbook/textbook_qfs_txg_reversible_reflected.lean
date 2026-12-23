import Qpu.General.Textbook.textbook_qfs_txg_reversible

/-- textbook_qfs_txg_reversible reflected by its shape -/
@[reflection] theorem textbook_qfs_txg_reversible_reflected (t : Fin 8) :
    (t.val = (t.val + 1) - 1) ∧ (t.val ≠ t.val + 1) :=
  ⟨Eq.symm (textbook_qfs_txg_reversible t).1, Ne.symm (textbook_qfs_txg_reversible t).2⟩
