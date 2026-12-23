import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega

namespace Qpu.Xai

theorem sum_replicate_int (n : Nat) (a : Int) : (List.replicate n a).sum = n * a := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [List.replicate_succ, List.sum_cons, ih]
    push_cast
    rw [Int.add_mul, Int.one_mul]
    omega

end Qpu.Xai
