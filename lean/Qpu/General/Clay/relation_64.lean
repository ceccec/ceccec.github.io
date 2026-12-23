import Qpu.Application.Grover.groverSize
import Qpu.Application.Qaoa.qaoaParams
import Qpu.General.AesGcm
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.Processing.Anyon.isingFusion

/-- Anyon, Grover, Qaoa, Shor, Stabilizer meet at 64. -/
theorem relation_64 : isingFusion rays = groverSize n ∧ isingFusion rays = qaoaParams bits := ⟨rfl, rfl⟩
