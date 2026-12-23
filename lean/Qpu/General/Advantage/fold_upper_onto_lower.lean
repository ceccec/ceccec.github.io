import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i

namespace Advantage

/-- A fold in half sends the upper half of a block onto the lower half, and only the upper half: a place of a block of `2 * h` places is in the upper half exactly when its mirror `Fin.rev` is in the lower. The site's icon folds by this (lean/tools/Fold.lean). By Fin.val_rev. -/
theorem fold_upper_onto_lower (h : Nat) (i : Fin (2 * h)) : h ≤ i.val ↔ (Fin.rev i).val < h := by
  rw [Fin.val_rev]; omega

end Advantage
