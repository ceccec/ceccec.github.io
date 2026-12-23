import Qpu.Processing.Stabilizer.paulis
import Qpu.Processing.Stabilizer.stabStates

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem stabilizer_all : stabStates 1 = 6 ∧ stabStates 2 = 60 ∧ stabStates 3 = 1080 ∧ paulis 1 = 16 := ⟨rfl, rfl, rfl, rfl⟩
