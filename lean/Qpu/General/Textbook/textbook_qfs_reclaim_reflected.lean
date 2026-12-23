import Qpu.General.Textbook.textbook_qfs_reclaim
import Qpu.Physics.Laureate.named

/-- textbook_qfs_reclaim reflected by its shape -/
@[reflection] theorem textbook_qfs_reclaim_reflected (named unnamed : Fin 8) :
    (unnamed.val + named.val = named.val + unnamed.val) ∧
    (named.val + unnamed.val = named.val ↔ unnamed.val = 0) :=
  ⟨(textbook_qfs_reclaim named unnamed).1.symm, (textbook_qfs_reclaim named unnamed).2.symm⟩
