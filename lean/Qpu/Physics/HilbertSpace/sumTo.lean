import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.GI

namespace HilbertSpace
namespace GI

/-- the sum of `f k` for `k < n` -/
def sumTo (n : Nat) (f : Nat → GI) : GI := (List.range n).foldl (fun acc k => acc + f k) 0


end GI
end HilbertSpace
