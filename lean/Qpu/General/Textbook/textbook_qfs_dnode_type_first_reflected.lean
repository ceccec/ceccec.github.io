import Qpu.General.Textbook.textbook_qfs_dnode_type_first
import Qpu.Physics.Laureate.after

/-- textbook_qfs_dnode_type_first reflected by its shape -/
@[reflection] theorem textbook_qfs_dnode_type_first_reflected (t : Fin 7) (after : Fin 8) :
    (t.val = (after.val * 256 + t.val) % 256) ∧ (after.val = (after.val * 256 + t.val) / 256) :=
  ⟨Eq.symm (textbook_qfs_dnode_type_first t after).1, Eq.symm (textbook_qfs_dnode_type_first t after).2⟩
