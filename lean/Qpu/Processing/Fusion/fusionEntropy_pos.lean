import Qpu.General.Lattice.mintOf_pos
import Qpu.Processing.Fusion.fusionEntropy

/-- Fusion entropy is positive, for every nn. -/
theorem fusionEntropy_pos (nn : Nat) : 0 < fusionEntropy nn := mintOf_pos nn
