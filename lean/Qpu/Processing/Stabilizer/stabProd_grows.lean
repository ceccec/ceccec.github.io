import Qpu.General.MlDsa.k
import Qpu.Processing.Stabilizer.stabProd
import Qpu.Processing.Stabilizer.stabProd_step

/-- The stabilizer product never shrinks across a factor, for every k. -/
theorem stabProd_grows (k : Nat) : stabProd k ≤ stabProd (k + 1) := by
  rw [stabProd_step]
  exact Nat.le_mul_of_pos_left _ (Nat.succ_pos _)
