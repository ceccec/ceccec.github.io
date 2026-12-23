import Qpu.Physics.HilbertSpace.basis

namespace Vocabulary

/-- A bit prepared in a basis: the bit and the basis it was prepared in. -/
def prepare (bit basis : Bool) : Bool × Bool := (bit, basis)


end Vocabulary
