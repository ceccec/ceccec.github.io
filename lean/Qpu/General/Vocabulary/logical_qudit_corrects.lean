import Qpu.General.Vocabulary.corrupt
import Qpu.General.Vocabulary.encode3
import Qpu.General.Vocabulary.majority3
import Qpu.Physics.PhysicalConstant.value

namespace Vocabulary

/-- 3.3.8 logical qudit: a three-level digit repeated three times survives any one error, at any position and of any value. -/
theorem logical_qudit_corrects :
    ((List.range 3).all fun d => (List.range 3).all fun position => (List.range 3).all fun value =>
      majority3 (corrupt (encode3 d) position value) == d) = true := by decide

end Vocabulary
