import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.Laureate.space

namespace Advantage

/-- The variation at an address: one digit for each side, the last side turning fastest. One read for each side. -/
def unrank : List Nat → Nat → List Nat
  | [], _ => []
  | s :: rest, i => (i / space rest) % s :: unrank rest (i % space rest)


end Advantage
