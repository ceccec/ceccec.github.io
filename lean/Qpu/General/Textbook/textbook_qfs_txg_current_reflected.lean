import Qpu.General.Textbook.textbook_qfs_txg_current
import Qpu.Physics.Laureate.named

/-- textbook_qfs_txg_current reflected by its shape -/
@[reflection] theorem textbook_qfs_txg_current_reflected (named head : Fin 8) :
    (¬(named.val < head.val) ∧ ¬(head.val < named.val)) ↔ (named.val = head.val) :=
  Iff.symm (textbook_qfs_txg_current named head)
