import Qpu.General.Nist.cnsaApexRung
import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Complete upward: the apex is the base carried by the mint of the levels above it, the rung below doubles into it,
and the apex's Grover floor is exactly the key beneath it, so the climb leaves no rung out. -/
theorem cnsa_seven_complete_upward :
    cnsaRungKeyBits _root_.seed * _root_.mint _root_.hexbit = cnsaRungKeyBits cnsaApexRung
      ∧ cnsaRungKeyBits _root_.hexbit * _root_.coins = cnsaRungKeyBits cnsaApexRung
      ∧ cnsaRungFloorBits cnsaApexRung = cnsaRungKeyBits _root_.hexbit := by decide +kernel

end Nist
