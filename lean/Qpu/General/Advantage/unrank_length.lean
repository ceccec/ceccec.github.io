import Qpu.General.Advantage.unrank
import Qpu.Physics.HilbertSpace.i

namespace Advantage

/-- Reading by address makes one read for each side. -/
theorem unrank_length (sizes : List Nat) (i : Nat) : (unrank sizes i).length = sizes.length := by
  induction sizes generalizing i with
  | nil => rfl
  | cons s rest ih => simp [unrank, ih]

end Advantage
