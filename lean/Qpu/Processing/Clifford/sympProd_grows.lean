import Qpu.General.MlDsa.omega
import Qpu.Processing.Clifford.sympFactor_ge_two
import Qpu.Processing.Clifford.sympProd
import Qpu.Processing.Clifford.sympProd_step

/-- The symplectic product never shrinks across a factor, for every j. -/
theorem sympProd_grows (j : Nat) : sympProd j ≤ sympProd (j + 1) := by
  rw [sympProd_step]
  exact Nat.le_mul_of_pos_left _ (by have h := sympFactor_ge_two j; omega)
