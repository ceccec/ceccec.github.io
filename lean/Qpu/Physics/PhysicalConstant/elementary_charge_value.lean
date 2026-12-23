import Qpu.Physics.PhysicalConstant.elementary_charge
import Qpu.Physics.PhysicalConstant.elementary_charge_row
import Qpu.Physics.PhysicalConstant.scale

namespace PhysicalConstant

theorem elementary_charge_value : elementary_charge = 1602176634 ∧ scale elementary_charge_row = 28 := by decide +kernel

end PhysicalConstant
/-- info: 'PhysicalConstant.elementary_charge_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.elementary_charge_value
