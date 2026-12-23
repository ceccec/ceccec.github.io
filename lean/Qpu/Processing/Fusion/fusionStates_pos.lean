import Qpu.General.Lattice.mintOf_pos
import Qpu.Processing.Fusion.fusionStates

/-- Fusion states are positive, for every nn. -/
theorem fusionStates_pos (nn : Nat) : 0 < fusionStates nn := mintOf_pos nn
