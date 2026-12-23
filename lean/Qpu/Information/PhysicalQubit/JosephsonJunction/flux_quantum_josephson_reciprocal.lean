import Qpu.Information.PhysicalQubit.JosephsonJunction.eExp
import Qpu.Information.PhysicalQubit.JosephsonJunction.hExp
import Qpu.Information.PhysicalQubit.JosephsonJunction.phi0Den
import Qpu.Information.PhysicalQubit.JosephsonJunction.phi0Num
import Qpu.Physics.PhysicalConstant.elementary_charge
import Qpu.Physics.PhysicalConstant.planck_constant

namespace JosephsonJunction

/-- the Josephson relations are reciprocal: Φ₀ · K_J = 1 -/
theorem flux_quantum_josephson_reciprocal : phi0Num * (2 * elementary_charge * 10 ^ hExp) = phi0Den * (planck_constant * 10 ^ eExp) := by
  unfold phi0Num phi0Den; decide +kernel

end JosephsonJunction
/-- info: 'JosephsonJunction.flux_quantum_josephson_reciprocal' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.flux_quantum_josephson_reciprocal
