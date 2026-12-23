import Qpu.General.Nist.cnsaRungCapacityBits
import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- Rung zero is CNSA 2.0 as deployed: AES-256 with the 128-bit Grover floor the suite accepts. -/
theorem cnsa_ladder_rung_zero_is_cnsa2 :
    cnsaRungKeyBits (_root_.seed - _root_.seed) = 256
      ∧ cnsaRungFloorBits (_root_.seed - _root_.seed) = 128
      ∧ cnsaRungCapacityBits (_root_.seed - _root_.seed) = 512 := by decide +kernel

end Nist
