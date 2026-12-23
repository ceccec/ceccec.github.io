import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Nothing is left over in either direction: the fold raised by the base is the apex, the apex less
the fold is the base, and the apex leaves no remainder on the base. -/
theorem cnsa_neither_direction_leaves_a_remainder :
    (cnsaRungKeyBits _root_.seed + cnsaRungKeyBits _root_.coins + cnsaRungKeyBits _root_.n
        + cnsaRungKeyBits _root_.hexbit) + cnsaRungKeyBits _root_.seed
      = cnsaRungKeyBits (_root_.hexbit + _root_.seed)
      ∧ cnsaRungKeyBits (_root_.hexbit + _root_.seed)
          - (cnsaRungKeyBits _root_.seed + cnsaRungKeyBits _root_.coins + cnsaRungKeyBits _root_.n
              + cnsaRungKeyBits _root_.hexbit) = cnsaRungKeyBits _root_.seed
      ∧ cnsaRungKeyBits (_root_.hexbit + _root_.seed) % cnsaRungKeyBits _root_.seed
          = _root_.seed - _root_.seed := by decide +kernel

end Nist
