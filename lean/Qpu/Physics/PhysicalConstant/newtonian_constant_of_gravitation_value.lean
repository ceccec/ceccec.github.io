import Qpu.Physics.PhysicalConstant.newtonian_constant_of_gravitation
import Qpu.Physics.PhysicalConstant.newtonian_constant_of_gravitation_row
import Qpu.Physics.PhysicalConstant.newtonian_constant_of_gravitation_uncertainty
import Qpu.Physics.PhysicalConstant.planck_constant_row
import Qpu.Physics.PhysicalConstant.scale
import Qpu.Physics.PhysicalConstant.uncertainty

namespace PhysicalConstant

theorem newtonian_constant_of_gravitation_value : newtonian_constant_of_gravitation = 667430 ∧
    newtonian_constant_of_gravitation_uncertainty = 15 ∧ scale newtonian_constant_of_gravitation_row = 16 ∧
    uncertainty planck_constant_row = 0 := by decide +kernel

end PhysicalConstant
/-- info: 'PhysicalConstant.newtonian_constant_of_gravitation_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.newtonian_constant_of_gravitation_value
