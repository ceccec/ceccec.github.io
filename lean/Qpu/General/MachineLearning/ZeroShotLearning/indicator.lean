import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

/-- The 0/1 lift of a Boolean attribute vector. -/
def indicator (v : Attr) : List Nat := v.map (fun b => if b then 1 else 0)













end Qpu.ZeroShot
