import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays
import Qpu.Processing.Annealing.chimera

/-- Annealing, Qaoa meet at 392. -/
theorem relation_392 : chimera rays = qaoaZz faces plane ∧ chimera rays = qaoaZz plane faces := ⟨rfl, rfl⟩
