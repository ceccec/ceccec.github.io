import Qpu.Information.PhysicalQubit.JosephsonJunction.eExp
import Qpu.Physics.PhysicalConstant.planck_constant

namespace JosephsonJunction
open PhysicalConstant

/-- the flux quantum Φ₀ = h / 2e, as a fraction: numerator h·10^eExp, denominator 2e·10^hExp (in webers) -/
def phi0Num : Nat := planck_constant * 10 ^ eExp

end JosephsonJunction
