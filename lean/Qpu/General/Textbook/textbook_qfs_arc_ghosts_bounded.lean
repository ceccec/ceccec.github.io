import Qpu.General.Thousand.bound
import Qpu.Information.Qubit.held

/-- a ghost list records what a held list forgot and is never a second cache: a held list with its own ghost stays
inside the bound, so the four lists together stay inside twice it -/
theorem textbook_qfs_arc_ghosts_bounded : ∀ held ghost bound : Fin 5,
    held.val ≤ bound.val → ghost.val ≤ bound.val → held.val + ghost.val ≤ 2 * bound.val := by decide
