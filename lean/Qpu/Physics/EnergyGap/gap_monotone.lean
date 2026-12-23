import Qpu.General.Lattice.mintOf_lt
import Qpu.General.MlDsa.k
import Qpu.Physics.EnergyGap.levelGap

/-- The gap never shrinks with level, for all level pairs. -/
theorem gap_monotone {k k' : Nat} (h : k ≤ k') : levelGap k ≤ levelGap k' := by
  cases Nat.lt_or_eq_of_le h with
  | inl hlt => exact Nat.le_of_lt (mintOf_lt hlt)
  | inr heq => rw [← heq]; exact Nat.le_refl _
