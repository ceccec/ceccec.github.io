import Qpu.General.Textbook.textbook_qfs_snapshot_clone

/-- textbook_qfs_snapshot_clone reflected by its shape -/
@[reflection] theorem textbook_qfs_snapshot_clone_reflected (t : Fin 8) :
    (t.val ≠ t.val + 1) ∧ (1 = (t.val + 1) - t.val) :=
  ⟨Ne.symm (textbook_qfs_snapshot_clone t).1, Eq.symm (textbook_qfs_snapshot_clone t).2⟩
