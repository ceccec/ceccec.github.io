import Qpu.Application.Grover.groverSize
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.plane
import Qpu.General.Mint.mint
import Qpu.Processing.Qft.qftStates

/-- Grover, Mint, Qft, Stabilizer meet at 268435456. -/
theorem relation_268435456 : mint plane = groverSize faces ∧ mint plane = qftStates plane := ⟨rfl, rfl⟩
