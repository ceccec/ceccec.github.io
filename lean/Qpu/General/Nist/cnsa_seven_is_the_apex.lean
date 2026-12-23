import Qpu.General.Nist.cnsaApexRung
import Qpu.General.Nist.cnsaRungCapacityBits
import Qpu.General.Nist.cnsaRungFloorBits
import Qpu.General.Nist.cnsaRungKeyBits
import Qpu.General.Nist.cnsaRungVersion

namespace Nist

/-- CNSA 7.0 is that apex: rung five carries version seven, an 8192-bit key, the 4096-bit floor Grover leaves of it,
and a 16384-bit sponge capacity. The ladder therefore names its own ceiling rather than stopping at a draft. -/
theorem cnsa_seven_is_the_apex :
    cnsaApexRung = 5 ∧ cnsaRungVersion cnsaApexRung = 7
      ∧ cnsaRungKeyBits cnsaApexRung = 8192
      ∧ cnsaRungFloorBits cnsaApexRung = 4096
      ∧ cnsaRungCapacityBits cnsaApexRung = 16384 := by decide +kernel

end Nist
