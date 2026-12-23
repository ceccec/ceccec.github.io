import Qpu.General.Lattice.mintOf_lt
import Qpu.General.Mint.mint
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Galois.glProd
import Qpu.Processing.Galois.glProd_step

/-- While i stays below n every factor is positive, so the partial product
    never vanishes — by induction on i, for all i < n. -/
theorem glProd_pos (i nn : Nat) (h : i < nn) : 0 < glProd nn i := by
  induction i with
  | zero => exact Nat.succ_pos 0
  | succ i ih =>
    rw [glProd_step]
    have hipos : mint i < mint nn := mintOf_lt (by omega : i < nn)
    exact Nat.mul_pos (by omega) (ih (by omega))
