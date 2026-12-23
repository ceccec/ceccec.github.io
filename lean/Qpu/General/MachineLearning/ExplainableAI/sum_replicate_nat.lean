import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega

namespace Qpu.Xai

theorem sum_replicate_nat (n k : Nat) : (List.replicate n k).sum = n * k := by
  induction n with
  | zero => simp
  | succ n ih => rw [List.replicate_succ, List.sum_cons, ih, Nat.succ_mul]; omega

end Qpu.Xai
