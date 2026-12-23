import Qpu.General.MlDsa.k
import Qpu.Physics.Operator

namespace Qpu.Xai

/-- Scale a row. -/
def smul (k : Nat) (r : List Nat) : List Nat := r.map (k * ·)


end Qpu.Xai
