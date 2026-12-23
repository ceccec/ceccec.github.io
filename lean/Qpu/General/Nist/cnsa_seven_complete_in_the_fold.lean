import Qpu.General.Nist.cnsaApexRung
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Complete in the fold: the rungs between base and apex sum to the apex less the base, the coin account that pays
for the descent balances that climb, and the fold restored to the base is the apex again, so neither direction leaves
a remainder at CNSA 7.0. What any mount does with that rung is not decided here. -/
theorem cnsa_seven_complete_in_the_fold :
    cnsaRungKeyBits _root_.seed + cnsaRungKeyBits (_root_.seed + _root_.seed) + cnsaRungKeyBits _root_.n
        + cnsaRungKeyBits _root_.hexbit
      = cnsaRungKeyBits cnsaApexRung - cnsaRungKeyBits _root_.seed
      ∧ cnsaRungKeyBits _root_.seed * (_root_.mint _root_.hexbit - _root_.seed)
          = cnsaRungKeyBits _root_.seed + cnsaRungKeyBits (_root_.seed + _root_.seed) + cnsaRungKeyBits _root_.n
              + cnsaRungKeyBits _root_.hexbit
      ∧ _root_.coins ^ _root_.hexbit = _root_.mint _root_.hexbit
      ∧ (cnsaRungKeyBits cnsaApexRung - cnsaRungKeyBits _root_.seed) + cnsaRungKeyBits _root_.seed
          = cnsaRungKeyBits cnsaApexRung := by decide +kernel

end Nist
