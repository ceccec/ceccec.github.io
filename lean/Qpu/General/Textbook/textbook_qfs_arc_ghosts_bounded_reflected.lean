import Qpu.General.Textbook.textbook_qfs_arc_ghosts_bounded
import Qpu.General.Thousand.bound
import Qpu.Information.Qubit.held

/-- textbook_qfs_arc_ghosts_bounded reflected by its shape -/
@[reflection] theorem textbook_qfs_arc_ghosts_bounded_reflected (held ghost bound : Fin 5) :
    ¬ (held.val + ghost.val ≤ 2 * bound.val) → ¬ ((held.val ≤ bound.val) ∧ (ghost.val ≤ bound.val)) :=
  fun hc hh => hc (textbook_qfs_arc_ghosts_bounded held ghost bound hh.1 hh.2)
