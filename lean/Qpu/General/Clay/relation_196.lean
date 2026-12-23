import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays

/-- Qaoa, Shor meet at 196. -/
theorem relation_196 : qaoaZz rays plane = qaoaZz faces faces ∧ qaoaZz rays plane = qaoaZz plane rays := ⟨rfl, rfl⟩
