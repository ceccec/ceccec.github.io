import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.omega
import Qpu.Processing.Stabilizer.stabSubgroup

/-- One more qubit doubles the stabilizer subgroup, for every nn. -/
theorem stabSubgroup_doubles (nn : Nat) : stabSubgroup (nn + 1) = 2 * stabSubgroup nn := by
  rw [stabSubgroup, stabSubgroup, mintOf_succ]
  omega
