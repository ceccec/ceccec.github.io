import Qpu.Processing.Anyon.fibFusion
import Qpu.Processing.Anyon.isingFusion

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem anyon_all : fibFusion 5 = 5 ∧ fibFusion 10 = 55 ∧ isingFusion 3 = 4 := ⟨rfl, rfl, rfl⟩
