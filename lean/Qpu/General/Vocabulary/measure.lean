import Qpu.Physics.HilbertSpace.basis

namespace Vocabulary

/-- A measurement in a basis: the bit when the bases agree, and no certain answer when they differ. -/
def measure (basis : Bool) (state : Bool × Bool) : Option Bool := if state.2 = basis then some state.1 else none




end Vocabulary
