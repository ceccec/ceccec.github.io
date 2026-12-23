import Qpu.Physics.PhysicalConstant.scale
import Qpu.Physics.PhysicalConstant.speed_of_light_in_vacuum
import Qpu.Physics.PhysicalConstant.speed_of_light_in_vacuum_row

namespace PhysicalConstant

theorem speed_of_light_in_vacuum_value : speed_of_light_in_vacuum = 299792458 ∧ scale speed_of_light_in_vacuum_row = 0 := by
  decide +kernel

end PhysicalConstant
/-- info: 'PhysicalConstant.speed_of_light_in_vacuum_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.speed_of_light_in_vacuum_value
