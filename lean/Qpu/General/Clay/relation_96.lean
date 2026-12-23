import Qpu.Application.Qaoa.qaoaX
import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.AesGcm
import Qpu.General.Lattice.n

/-- Qaoa, Shor meet at 96. -/
theorem relation_96 : qaoaZz n bits = qaoaZz bits n ∧ qaoaZz n bits = qaoaX n bits := ⟨rfl, rfl⟩
