import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- The navigational pyramid: the four rungs above the base fold into the fifth, which carries their
whole sum less its own base, so the apex is reached by one step and not by walking the levels. -/
theorem cnsa_pyramid_folds_four_rungs_into_the_fifth :
    cnsaRungKeyBits _root_.seed + cnsaRungKeyBits _root_.coins + cnsaRungKeyBits _root_.n
        + cnsaRungKeyBits _root_.hexbit
      = cnsaRungKeyBits (_root_.hexbit + _root_.seed) - cnsaRungKeyBits _root_.seed
      ∧ cnsaRungKeyBits (_root_.hexbit + _root_.seed) = 8192
      ∧ cnsaRungKeyBits _root_.seed + cnsaRungKeyBits _root_.coins + cnsaRungKeyBits _root_.n
          + cnsaRungKeyBits _root_.hexbit = 7680 := by decide +kernel

end Nist
