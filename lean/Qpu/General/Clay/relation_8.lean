import Qpu.General.Hybrid.hybridSpeed
import Qpu.General.Lattice.n
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-- Annealing, Anyon, Hybrid, Lattice, Mint, Qaoa, Qft, Shor, Stabilizer meet at 8. -/
theorem relation_8 : vertices = hybridSpeed ∧ vertices = mint n := ⟨rfl, rfl⟩
