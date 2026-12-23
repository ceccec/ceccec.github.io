import Qpu.General.MachineLearning.ZeroShotLearning.allVecs
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ

namespace Qpu.ZeroShot

theorem allVecs_length (d : Nat) : (allVecs d).length = mint d := by
  induction d with
  | zero => rfl
  | succ d ih => simp [allVecs, List.length_append, List.length_map, ih, mintOf_succ]

end Qpu.ZeroShot
