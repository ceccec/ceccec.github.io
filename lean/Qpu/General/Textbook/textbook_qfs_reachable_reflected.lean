import Qpu.General.Textbook.textbook_qfs_reachable
import Qpu.General.Vocabulary.corrupt

/-- textbook_qfs_reachable reflected by its shape -/
@[reflection] theorem textbook_qfs_reachable_reflected (unnamed missing corrupt : Fin 8) :
    (unnamed.val = 0 ∧ missing.val = 0 ∧ corrupt.val = 0) ↔ (unnamed.val + missing.val + corrupt.val = 0) :=
  Iff.symm (textbook_qfs_reachable unnamed missing corrupt)
