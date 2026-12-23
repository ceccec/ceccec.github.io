import Qpu.General.Sha3.capacity
import Qpu.General.Sha3.rate

namespace Sha3

/-- The rate of each SHA-3 instance is the width less twice its digest length (§6.1). -/
theorem sha3_rates_fips_202 :
    rate 224 = 1152 ∧ capacity 224 = 448 ∧ rate 256 = 1088 ∧ rate 384 = 832 ∧ capacity 384 = 768
      ∧ rate 512 = 576 := by decide

end Sha3
