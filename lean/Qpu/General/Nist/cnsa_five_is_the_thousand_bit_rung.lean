import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungVersion

namespace Nist

/-- CNSA 5.0 is the thousand-bit rung: rung three carries version five, its Grover floor is the first
on the ladder to cover a thousand bits, and the rung below it does not reach. The thousand-bit object
therefore has a standard to sit in, which is not the same as being solved. -/
theorem cnsa_five_is_the_thousand_bit_rung :
    cnsaRungVersion _root_.n = 5
      ∧ 1000 ≤ cnsaRungFloorBits _root_.n
      ∧ cnsaRungFloorBits _root_.coins < 1000
      ∧ cnsaRungVersion (_root_.seed - _root_.seed) = 2
      ∧ cnsaRungVersion _root_.seed = 3
      ∧ cnsaRungVersion _root_.coins = 4
      ∧ cnsaRungVersion _root_.hexbit = 6 := by decide +kernel

end Nist
