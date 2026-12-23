import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint
import Qpu.Processing.Annealing.chimera
import Qpu.Processing.Anyon.isingFusion

/-- Annealing, Anyon, Mint, Qaoa, Qft, Shor, Stabilizer meet at 128. -/
theorem relation_128 : mint rays = chimera hexbit ∧ mint rays = isingFusion vertices := ⟨rfl, rfl⟩
