import Qpu.Physics.PhysicalConstant.exponent
import Qpu.Physics.PhysicalConstant.fraction_digits
import Qpu.Physics.PhysicalConstant.josephson_constant
import Qpu.Physics.PhysicalConstant.josephson_constant_row

namespace PhysicalConstant

theorem josephson_constant_value : josephson_constant = 4835978484 ∧ fraction_digits josephson_constant_row = 4 ∧
    exponent josephson_constant_row = 9 := by decide +kernel

end PhysicalConstant
/-- info: 'PhysicalConstant.josephson_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.josephson_constant_value
