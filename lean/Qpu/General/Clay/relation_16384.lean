import Qpu.Application.Grover.groverSize
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays
import Qpu.General.Mint.mint
import Qpu.Processing.Qft.qftStates

/-- Anyon, Grover, Mint, Qft, Stabilizer meet at 16384. -/
theorem relation_16384 : mint faces = groverSize rays ∧ mint faces = qftStates faces := ⟨rfl, rfl⟩
