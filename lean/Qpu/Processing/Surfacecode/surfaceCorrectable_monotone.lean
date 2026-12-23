import Qpu.General.Lattice.seed
import Qpu.Processing.Surfacecode.surfaceCorrectable

/-- Higher distance corrects at least as much, for all distance pairs. -/
theorem surfaceCorrectable_monotone {d₁ d₂ : Nat} (h : d₁ ≤ d₂) :
    surfaceCorrectable d₁ ≤ surfaceCorrectable d₂ := by
  rw [surfaceCorrectable, surfaceCorrectable]
  exact Nat.div_le_div_right (Nat.sub_le_sub_right h seed)
