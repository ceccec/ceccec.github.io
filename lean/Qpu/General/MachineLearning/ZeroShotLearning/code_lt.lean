import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem code_lt (a : Attr) : code a < mint a.length := by
  induction a with
  | nil => simp [code, mint]
  | cons b bs ih =>
    simp only [code, List.length_cons, mintOf_succ]
    split <;> omega

end Qpu.ZeroShot
