import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

def subV {d : Nat} (u v : Vec d) : Vec d := fun i => u i - v i


end Qpu.Federated
