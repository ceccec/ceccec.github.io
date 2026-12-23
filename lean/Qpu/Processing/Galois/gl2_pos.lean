import Qpu.General.Lattice.mintOf_lt_succ
import Qpu.General.MlDsa.omega
import Qpu.Processing.Galois.gl2
import Qpu.Processing.Galois.glProd_pos
import Qpu.Processing.Galois.glProd_step

/-- GL(n, 2) is a nonempty group, for every n ≥ 1: the last factor is a strict
    doubling gap and the earlier ones are covered by glProd_pos. -/
theorem gl2_pos (nn : Nat) (h : 0 < nn) : 0 < gl2 nn := by
  cases nn with
  | zero => exact absurd h (Nat.not_lt_zero 0).elim
  | succ nn =>
    rw [gl2, glProd_step]
    exact Nat.mul_pos (by have hpos := mintOf_lt_succ nn; omega) (glProd_pos nn (nn + 1) (by omega))
