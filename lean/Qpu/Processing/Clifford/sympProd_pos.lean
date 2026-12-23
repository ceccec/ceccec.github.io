import Qpu.General.MlDsa.omega
import Qpu.Processing.Clifford.sympFactor_ge_two
import Qpu.Processing.Clifford.sympProd
import Qpu.Processing.Clifford.sympProd_step

/-- The symplectic product never vanishes, for every j. -/
theorem sympProd_pos (j : Nat) : 0 < sympProd j := by
  induction j with
  | zero => exact Nat.succ_pos 0
  | succ j ih =>
    rw [sympProd_step]
    exact Nat.mul_pos (by have h := sympFactor_ge_two j; omega) ih
