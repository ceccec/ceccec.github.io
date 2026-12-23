import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- The rungs after it, drafted: each key doubles and every floor is the key of the rung below, so
no rung is a jump and none is a gap. -/
theorem cnsa_ladder_future_rungs_double_without_a_gap :
    cnsaRungKeyBits _root_.coins = 1024 ∧ cnsaRungKeyBits _root_.n = 2048
      ∧ cnsaRungKeyBits _root_.hexbit = 4096
      ∧ cnsaRungFloorBits _root_.coins = cnsaRungKeyBits _root_.seed
      ∧ cnsaRungFloorBits _root_.n = cnsaRungKeyBits _root_.coins
      ∧ cnsaRungFloorBits _root_.hexbit = cnsaRungKeyBits _root_.n := by decide +kernel

end Nist
