import Qpu.Physics.Laureate.space

namespace Advantage

/-- The address of a variation, from its digits. -/
def rank : List Nat → List Nat → Nat
  | _ :: rest, d :: ds => d * space rest + rank rest ds
  | _, _ => 0








end Advantage
