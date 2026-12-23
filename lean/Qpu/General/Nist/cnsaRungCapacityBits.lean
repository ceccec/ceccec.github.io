import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- A sponge carries twice the key it protects, so the capacity is a coin's multiple of it. -/
def cnsaRungCapacityBits (rung : Nat) : Nat := cnsaRungKeyBits rung * _root_.coins


end Nist
