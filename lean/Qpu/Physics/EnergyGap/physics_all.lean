import Qpu.Physics.EnergyGap.levelGap

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem physics_all : levelGap 0 = 1 ∧ levelGap 1 = 2 ∧ levelGap 2 = 4 ∧ levelGap 3 = 8 := ⟨rfl, rfl, rfl, rfl⟩
