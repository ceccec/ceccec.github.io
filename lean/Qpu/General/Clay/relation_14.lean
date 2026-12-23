import Qpu.Application.Qaoa.qaoaParams
import Qpu.Communication.Coil.coil
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays

/-- Coil, Lattice, Qaoa, Qft, Shor meet at 14. -/
theorem relation_14 : faces = coil ∧ faces = qaoaParams rays := ⟨rfl, rfl⟩
