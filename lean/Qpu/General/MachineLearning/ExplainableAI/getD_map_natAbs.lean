import Qpu.General.Sha3.l
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

theorem getD_map_natAbs (l : List Int) (i : Nat) :
    (l.map Int.natAbs).getD i 0 = (l.getD i 0).natAbs := by
  induction l generalizing i with
  | nil => simp
  | cons a as ih =>
    cases i with
    | zero => simp
    | succ i => rw [List.map_cons, List.getD_cons_succ, List.getD_cons_succ]; exact ih i

end Qpu.Xai
