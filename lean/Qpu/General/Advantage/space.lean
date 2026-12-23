import Qpu.Physics.Laureate.space

namespace Advantage

/-- The space the sides span: their product. -/
def space : List Nat → Nat
  | [] => 1
  | s :: rest => s * space rest


end Advantage
