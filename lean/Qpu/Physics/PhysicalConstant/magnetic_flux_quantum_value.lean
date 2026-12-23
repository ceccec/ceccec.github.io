import Qpu.Physics.PhysicalConstant.magnetic_flux_quantum
import Qpu.Physics.PhysicalConstant.magnetic_flux_quantum_row
import Qpu.Physics.PhysicalConstant.scale

namespace PhysicalConstant

theorem magnetic_flux_quantum_value : magnetic_flux_quantum = 2067833848 ∧ scale magnetic_flux_quantum_row = 24 := by
  decide +kernel

end PhysicalConstant
/-- info: 'PhysicalConstant.magnetic_flux_quantum_value' does not depend on any axioms -/
#guard_msgs in #print axioms PhysicalConstant.magnetic_flux_quantum_value
