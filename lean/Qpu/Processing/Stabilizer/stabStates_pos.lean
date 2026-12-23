import Qpu.General.Lattice.mintOf_pos
import Qpu.Processing.Stabilizer.stabProd_pos
import Qpu.Processing.Stabilizer.stabStates

/-- n qubits always have stabilizer states, for every n. -/
theorem stabStates_pos (nn : Nat) : 0 < stabStates nn :=
  Nat.mul_pos (mintOf_pos nn) (stabProd_pos nn)
