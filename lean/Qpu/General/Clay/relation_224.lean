import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.AesGcm
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.vertices

/-- Qaoa, Shor meet at 224. -/
theorem relation_224 : qaoaZz rays bits = qaoaZz vertices plane ∧ qaoaZz rays bits = qaoaZz bits rays := ⟨rfl, rfl⟩
