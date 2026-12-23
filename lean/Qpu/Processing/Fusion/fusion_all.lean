import Qpu.Processing.Fusion.fusionDim
import Qpu.Processing.Fusion.fusionEntropy
import Qpu.Processing.Fusion.fusionStates

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem fusion_all : fusionStates 1 = 2 ∧ fusionDim 2 = 4 ∧ fusionEntropy 2 = 4 := ⟨rfl, rfl, rfl⟩
