import Qpu.General.MlDsa.k
import Qpu.Processing.Stabilizer.stabProd
import Qpu.Processing.Stabilizer.stabProd_step

/-- The stabilizer product never vanishes, for every k. -/
theorem stabProd_pos (k : Nat) : 0 < stabProd k := by
  induction k with
  | zero => exact Nat.succ_pos 0
  | succ k ih =>
    rw [stabProd_step]
    exact Nat.mul_pos (Nat.succ_pos _) ih
