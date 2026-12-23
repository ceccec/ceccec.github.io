import Qpu.General.Sha3.l
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- `getD` ignores a `set` at a different index. -/
theorem getD_set_ne {α : Type} (l : List α) (i j : Nat) (v d : α) (h : i ≠ j) :
    (l.set i v).getD j d = l.getD j d := by
  rw [List.getD_eq_getElem?_getD, List.getD_eq_getElem?_getD, List.getElem?_set_ne h]

end Qpu.Xai
