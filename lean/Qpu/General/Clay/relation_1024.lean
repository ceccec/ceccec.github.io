import Qpu.Application.Qaoa.qaoaX
import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.AesGcm
import Qpu.General.Lattice.hexbit
import Qpu.Processing.Stabilizer.paulis

/-- Grover, Qaoa, Stabilizer meet at 1024. -/
theorem relation_1024 : qaoaZz bits bits = qaoaX bits bits ∧ qaoaZz bits bits = paulis hexbit := ⟨rfl, rfl⟩
