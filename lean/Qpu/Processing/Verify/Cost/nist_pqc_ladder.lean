import Qpu.Processing.Verify.Cost.category1
import Qpu.Processing.Verify.Cost.category2
import Qpu.Processing.Verify.Cost.category3
import Qpu.Processing.Verify.Cost.category5

namespace Qpu.Verify.Cost

theorem nist_pqc_ladder : category1 = category2 ∧ category2 < category3 ∧ category3 < category5 := by decide

end Qpu.Verify.Cost
