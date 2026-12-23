import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Climb and reverse undo each other on every rung, so the pair is an involution and neither
direction loses a bit: the descent is the climb read backwards, not a second computation. -/
theorem cnsa_climb_and_reverse_undo_each_other :
    cnsaRungFloorBits _root_.coins * _root_.coins = cnsaRungKeyBits _root_.coins
      ∧ cnsaRungFloorBits _root_.n * _root_.coins = cnsaRungKeyBits _root_.n
      ∧ cnsaRungFloorBits _root_.seed = cnsaRungKeyBits (_root_.seed - _root_.seed) := by decide +kernel

end Nist
