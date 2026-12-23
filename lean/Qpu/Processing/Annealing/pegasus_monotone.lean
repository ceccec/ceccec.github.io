import Qpu.General.Lattice.n
import Qpu.General.Lattice.vertices
import Qpu.Processing.Annealing.pegasus

/-- Pegasus counts never shrink with more cells: the m·(m−1) factor is
    monotone cell by cell, for all size pairs. -/
theorem pegasus_monotone {m m' : Nat} (h : m ≤ m') : pegasus m ≤ pegasus m' := by
  rw [pegasus, pegasus]
  rw [Nat.mul_assoc (vertices * n) m, Nat.mul_assoc (vertices * n) m']
  exact Nat.mul_le_mul (Nat.le_refl _) (Nat.mul_le_mul h (Nat.sub_le_sub_right h 1))
