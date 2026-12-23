import Qpu.General.Sha2
import Qpu.General.Textbook.textbook_qfs_arc_target
import Qpu.General.Thousand.bound

/-- textbook_qfs_arc_target reflected by its shape -/
@[reflection] theorem textbook_qfs_arc_target_reflected (p step bound : Fin 8) :
    (bound.val ≥ min (p.val + step.val) bound.val) ∧ (p.val ≥ p.val - step.val) :=
  textbook_qfs_arc_target p step bound
