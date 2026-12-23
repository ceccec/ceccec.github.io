import Qpu.Processing.Surfacecode.surfaceCorrectable
import Qpu.Processing.Surfacecode.surfaceLogical
import Qpu.Processing.Surfacecode.surfacePhysical

/-- The textbook spot values, decided by the kernel as controls on the
    monotone and positivity theorems. -/
theorem surfacecode_all : surfacePhysical 3 = 13 ∧ surfaceCorrectable 5 = 2 ∧ surfaceLogical = 2 := ⟨rfl, rfl, rfl⟩
