import Qpu.General.Lattice.mintOf_pos
import Qpu.Processing.Fusion.fusionDim

/-- Fusion dimension is positive, for every nn. -/
theorem fusionDim_pos (nn : Nat) : 0 < fusionDim nn := mintOf_pos nn
