import Qpu.General.Textbook.textbook_qfs_ditto

/-- textbook_qfs_ditto reflected by its shape -/
@[reflection] theorem textbook_qfs_ditto_reflected (nibble : Fin 16) :
    (15 = nibble.val + (15 - nibble.val)) ∧ (nibble.val ≠ 15 - nibble.val) :=
  ⟨Eq.symm (textbook_qfs_ditto nibble).1, Ne.symm (textbook_qfs_ditto nibble).2⟩
