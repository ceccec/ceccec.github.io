import Qpu.General.Lattice.vertices
import Qpu.Processing.Annealing.chimera

/-- Chimera counts never shrink with more cells, for all size pairs. -/
theorem chimera_monotone {m m' : Nat} (h : m ≤ m') : chimera m ≤ chimera m' := by
  rw [chimera, chimera]
  exact Nat.mul_le_mul (Nat.le_refl vertices) (Nat.pow_le_pow_left h 2)
