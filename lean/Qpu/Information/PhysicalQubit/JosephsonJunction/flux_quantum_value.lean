import Qpu.Information.PhysicalQubit.JosephsonJunction.phi0Den
import Qpu.Information.PhysicalQubit.JosephsonJunction.phi0Num
import Qpu.Physics.PhysicalConstant.magnetic_flux_quantum
import Qpu.Physics.PhysicalConstant.magnetic_flux_quantum_row
import Qpu.Physics.PhysicalConstant.scale

namespace JosephsonJunction

/-- Φ₀ = 2.067 833 848 … × 10⁻¹⁵ Wb: it lies in [2 067 833 848, 2 067 833 849] × 10⁻²⁴ -/
theorem flux_quantum_value :
    magnetic_flux_quantum * phi0Den ≤ phi0Num * 10 ^ scale magnetic_flux_quantum_row ∧
    phi0Num * 10 ^ scale magnetic_flux_quantum_row < (magnetic_flux_quantum + 1) * phi0Den := by
  unfold phi0Num phi0Den; decide +kernel

end JosephsonJunction
/-- info: 'JosephsonJunction.flux_quantum_value' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.flux_quantum_value
