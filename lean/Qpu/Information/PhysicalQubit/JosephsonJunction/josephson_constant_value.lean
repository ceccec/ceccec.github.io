import Qpu.Information.PhysicalQubit.JosephsonJunction.eExp
import Qpu.Information.PhysicalQubit.JosephsonJunction.hExp
import Qpu.Physics.PhysicalConstant.elementary_charge
import Qpu.Physics.PhysicalConstant.exponent
import Qpu.Physics.PhysicalConstant.fraction_digits
import Qpu.Physics.PhysicalConstant.josephson_constant
import Qpu.Physics.PhysicalConstant.josephson_constant_row
import Qpu.Physics.PhysicalConstant.josephson_constant_value
import Qpu.Physics.PhysicalConstant.planck_constant

namespace JosephsonJunction

/-- the Josephson constant K_J = 2e / h = 483 597.848 4 … GHz/V: 2e·10^hExp / (h·10^eExp) in [483 597 848 4, 483 597 848 5] × 10⁻⁴ GHz/V -/
theorem josephson_constant_value :
    josephson_constant * (planck_constant * 10 ^ eExp) * 10 ^ exponent josephson_constant_row ≤
      2 * elementary_charge * 10 ^ hExp * 10 ^ fraction_digits josephson_constant_row ∧
    2 * elementary_charge * 10 ^ hExp * 10 ^ fraction_digits josephson_constant_row <
      (josephson_constant + 1) * (planck_constant * 10 ^ eExp) * 10 ^ exponent josephson_constant_row := by decide +kernel

end JosephsonJunction
/-- info: 'JosephsonJunction.josephson_constant_value' does not depend on any axioms -/
#guard_msgs in #print axioms JosephsonJunction.josephson_constant_value
