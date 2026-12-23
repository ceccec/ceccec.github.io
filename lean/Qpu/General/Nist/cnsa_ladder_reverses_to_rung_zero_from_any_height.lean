import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- The reverse of the ladder, in the same rungs: dividing a rung's key by the mint of that rung
returns the key of rung zero exactly, from any height, so every rung reverses to CNSA 2.0 and not to
something near it. -/
theorem cnsa_ladder_reverses_to_rung_zero_from_any_height :
    cnsaRungKeyBits _root_.coins / _root_.mint _root_.coins = cnsaRungKeyBits (_root_.seed - _root_.seed)
      ∧ cnsaRungKeyBits _root_.n / _root_.mint _root_.n = cnsaRungKeyBits (_root_.seed - _root_.seed)
      ∧ cnsaRungKeyBits _root_.hexbit / _root_.mint _root_.hexbit
          = cnsaRungKeyBits (_root_.seed - _root_.seed) := by decide +kernel

end Nist
