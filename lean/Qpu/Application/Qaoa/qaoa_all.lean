import Qpu.Application.Qaoa.qaoaParams
import Qpu.Application.Qaoa.qaoaX
import Qpu.Application.Qaoa.qaoaZz

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem qaoa_all : qaoaParams 3 = 6 ∧ qaoaZz 2 5 = 10 ∧ qaoaX 3 4 = 12 := ⟨rfl, rfl, rfl⟩
