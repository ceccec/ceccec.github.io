import Qpu.Information.PhysicalQubit.JosephsonJunction.eExp
import Qpu.Information.PhysicalQubit.JosephsonJunction.hExp
import Qpu.Information.PhysicalQubit.JosephsonJunction.phi0Den
import Qpu.Information.PhysicalQubit.JosephsonJunction.phi0Num
import Qpu.Physics.PhysicalConstant.elementary_charge
import Qpu.Physics.PhysicalConstant.planck_constant

namespace JosephsonJunction

/-- Φ₀ · 2e = h, exactly: the flux quantum is the Planck constant over twice the elementary charge -/
theorem flux_quantum_definition : phi0Num * (2 * elementary_charge) * 10 ^ hExp = planck_constant * phi0Den * 10 ^ eExp := by
  unfold phi0Num phi0Den; decide +kernel

end JosephsonJunction
/-- info: 'JosephsonJunction.flux_quantum_definition' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.flux_quantum_definition
