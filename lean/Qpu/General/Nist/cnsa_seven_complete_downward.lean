import Qpu.General.Nist.cnsaApexRung
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Complete downward: the apex divided by the mint of a step lands exactly on the rung that many levels below, for
every level there is, and it leaves no remainder on the base. -/
theorem cnsa_seven_complete_downward :
    cnsaRungKeyBits cnsaApexRung / _root_.mint _root_.seed = cnsaRungKeyBits _root_.hexbit
      ∧ cnsaRungKeyBits cnsaApexRung / _root_.mint (_root_.seed + _root_.seed) = cnsaRungKeyBits _root_.n
      ∧ cnsaRungKeyBits cnsaApexRung / _root_.mint _root_.n = cnsaRungKeyBits _root_.coins
      ∧ cnsaRungKeyBits cnsaApexRung / _root_.mint _root_.hexbit = cnsaRungKeyBits _root_.seed
      ∧ cnsaRungKeyBits cnsaApexRung % cnsaRungKeyBits _root_.seed
          = _root_.seed - _root_.seed := by decide +kernel

end Nist
