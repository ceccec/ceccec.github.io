import Qpu.Physics.HilbertSpace.Vec

namespace Vocabulary

/-- The weights of the two outcomes: the squared amplitudes. -/
def weights (v : Vec) : Int × Int := (v.1 * v.1, v.2 * v.2)


end Vocabulary
