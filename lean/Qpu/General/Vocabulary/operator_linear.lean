import Qpu.General.MlDsa.omega
import Qpu.General.Vocabulary.Mat
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.Operator

namespace Vocabulary

/-- 3.2.2 operator: an operator is linear, so it acts on a sum as the sum of its actions. -/
theorem operator_linear (m : Mat) (u v : Vec) :
    m.apply (u.1 + v.1, u.2 + v.2) = ((m.apply u).1 + (m.apply v).1, (m.apply u).2 + (m.apply v).2) := by
  simp only [Mat.apply, Int.mul_add]
  refine Prod.ext ?_ ?_ <;> simp only <;> omega

end Vocabulary
