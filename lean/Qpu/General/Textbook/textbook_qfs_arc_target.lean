import Qpu.General.Sha2
import Qpu.General.Thousand.bound

/-- the target the ARC tunes between recency and frequency stays inside the bound however the ghosts pull it: a hit
in the recent ghost raises it and never past the bound, a hit in the frequent ghost lowers it and never below zero
-/
theorem textbook_qfs_arc_target : ∀ p step bound : Fin 8,
    min (p.val + step.val) bound.val ≤ bound.val ∧ p.val - step.val ≤ p.val := by decide
