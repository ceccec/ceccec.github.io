import Qpu.Physics.PhysicalConstant.boltzmann_constant
import Qpu.Physics.PhysicalConstant.boltzmann_constant_row
import Qpu.Physics.PhysicalConstant.scale

namespace PhysicalConstant

theorem boltzmann_constant_value : boltzmann_constant = 1380649 ∧ scale boltzmann_constant_row = 29 := by decide +kernel

end PhysicalConstant
/-- info: 'PhysicalConstant.boltzmann_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.boltzmann_constant_value
