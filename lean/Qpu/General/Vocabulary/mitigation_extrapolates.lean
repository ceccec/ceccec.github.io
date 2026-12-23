import Qpu.General.MlDsa.omega
import Qpu.Physics.PhysicalConstant.value

namespace Vocabulary

/-- 3.4.7 quantum error mitigation: from a value measured at one and at two units of noise, the value without noise is twice the first minus the second. -/
theorem mitigation_extrapolates (value noise : Int) : 2 * (value - noise) - (value - 2 * noise) = value := by
  omega

end Vocabulary
