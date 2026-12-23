import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- The `i`-th coordinates of a list of updates. -/
def coord {d : Nat} (i : Fin d) (us : List (Vec d)) : List Int := us.map (fun u => u i)


end Qpu.Federated
