import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- And CNSA 5.0's own parameters, read off the ladder: a 2048-bit key, a 1024-bit floor after Grover
halves it, and a 4096-bit sponge capacity. -/
theorem cnsa_five_parameters :
    cnsaRungKeyBits _root_.n = 2048
      ∧ cnsaRungFloorBits _root_.n = 1024
      ∧ cnsaRungKeyBits _root_.n * _root_.coins = 4096 := by decide +kernel

end Nist
