import Qpu.General.Sha3.capacity
import Qpu.General.Sha3.rate

namespace Sha3

/-- The rate of each SHAKE instance is the width less twice its security strength (§6.2). -/
theorem shake_fips_202 :
    rate 128 = 1344 ∧ capacity 128 = 256 ∧ rate 256 = 1088 ∧ capacity 256 = 512 := by decide

end Sha3
