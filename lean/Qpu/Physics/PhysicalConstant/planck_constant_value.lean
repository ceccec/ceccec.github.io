import Qpu.Physics.PhysicalConstant.planck_constant
import Qpu.Physics.PhysicalConstant.planck_constant_row
import Qpu.Physics.PhysicalConstant.scale

namespace PhysicalConstant

theorem planck_constant_value : planck_constant = 662607015 ∧ scale planck_constant_row = 42 := by decide +kernel

end PhysicalConstant
/-- info: 'PhysicalConstant.planck_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.planck_constant_value
