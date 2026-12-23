import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- The inverted pyramid is the reverse: dividing the apex by the mint of a step lands exactly on the
rung that many levels below, so a descent costs one division a level and needs no table of its own. -/
theorem cnsa_inverted_pyramid_descends_by_one_division_a_level :
    cnsaRungKeyBits (_root_.hexbit + _root_.seed) / _root_.mint _root_.seed
        = cnsaRungKeyBits _root_.hexbit
      ∧ cnsaRungKeyBits (_root_.hexbit + _root_.seed) / _root_.mint _root_.coins = cnsaRungKeyBits _root_.n
      ∧ cnsaRungKeyBits (_root_.hexbit + _root_.seed) / _root_.mint _root_.n = cnsaRungKeyBits _root_.coins
      ∧ cnsaRungKeyBits (_root_.hexbit + _root_.seed) / _root_.mint _root_.hexbit
          = cnsaRungKeyBits _root_.seed := by decide +kernel

end Nist
