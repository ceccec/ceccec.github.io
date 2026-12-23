import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.GI
import Qpu.Physics.HilbertSpace.Vec

namespace HilbertSpace
namespace GI

/-- the basis state `b` -/
def basis (b : Nat) : Vec := fun r => if r = b then 1 else 0


end GI
end HilbertSpace
