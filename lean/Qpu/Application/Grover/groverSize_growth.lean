import Qpu.Application.Grover.groverSize
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_add
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega

/-- Unlimited growth: the database for k+1 qubit pairs is exactly four times the
    k-pair one, for every k — no bound is hidden in a spot value. -/
theorem groverSize_growth (k : Nat) : groverSize (k + 1) = 4 * groverSize k := by
  rw [groverSize, groverSize, show 2 * (k + 1) = 2 * k + 2 from by omega, mintOf_add]
  rw [show mint 2 = 4 from rfl, Nat.mul_comm]
