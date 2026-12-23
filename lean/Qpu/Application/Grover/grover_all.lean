import Qpu.Application.Grover.groverIters
import Qpu.Application.Grover.groverSize

/-- The textbook spot values, decided by the kernel as controls on the growth theorems. -/
theorem grover_all : groverIters 2 = 3 ∧ groverIters 5 = 25 ∧ groverSize 5 = 1024 := ⟨rfl, rfl, rfl⟩
