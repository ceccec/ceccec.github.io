import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

namespace Qpu.Xai

/-- The point of the ablation path with the first `k` features set to the baseline. -/
def blend (x b : List Int) (k : Nat) : List Int := b.take k ++ x.drop k


end Qpu.Xai
