import Qpu.General.Lattice.mintOf_lt
import Qpu.General.Mint.mint
import Qpu.General.MlDsa.omega

/-- Each symplectic factor 4^j − 1 is at least 2 − 1, for every j. -/
theorem sympFactor_ge_two (j : Nat) : 2 ≤ mint (2 * (j + 1)) := by
  have h : mint 1 < mint (2 * (j + 1)) := mintOf_lt (by omega)
  rw [show mint 1 = 2 from rfl] at h
  exact Nat.le_of_lt h
