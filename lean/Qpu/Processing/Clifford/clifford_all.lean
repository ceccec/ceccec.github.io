import Qpu.Processing.Clifford.cliffordOrder
import Qpu.Processing.Clifford.symplectic

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem clifford_all : symplectic 1 = 6 ∧ symplectic 2 = 720 ∧ symplectic 3 = 1451520 ∧ cliffordOrder 2 = 11520 := ⟨rfl, rfl, rfl, rfl⟩
