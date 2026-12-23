import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

namespace Vocabulary

/-- The squared gap, up to a constant, of the path from minus Z to minus X at step `k` of `n`. -/
def gapSquared (n k : Nat) : Nat := (n - k) * (n - k) + k * k




end Vocabulary
