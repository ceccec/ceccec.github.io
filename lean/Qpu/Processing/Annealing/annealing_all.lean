import Qpu.Processing.Annealing.chimera
import Qpu.Processing.Annealing.pegasus

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem annealing_all : chimera 16 = 2048 ∧ pegasus 16 = 5760 := ⟨rfl, rfl⟩
