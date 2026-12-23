import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.omega
import Qpu.Processing.Anyon.isingFusion

/-- One more Ising pair doubles the fusion space, for every nonempty m — the
    doubling is exact, from mintOf_succ. -/
theorem isingFusion_succ (m : Nat) (h : 0 < m) : isingFusion (m + 1) = 2 * isingFusion m := by
  rw [isingFusion, isingFusion]
  rw [seed_eq, Nat.add_sub_cancel]
  have e : m = m - 1 + 1 := by omega
  rw [e, mintOf_succ, Nat.add_sub_cancel]
  omega
