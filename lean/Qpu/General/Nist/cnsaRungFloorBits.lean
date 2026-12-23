import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Grover halves a key, so the floor a rung guarantees is a coin's share of its key. -/
def cnsaRungFloorBits (rung : Nat) : Nat := cnsaRungKeyBits rung / _root_.coins


end Nist
