import Qpu.Physics.PhysicalConstant.atto
import Qpu.Physics.PhysicalConstant.elementary_charge_row
import Qpu.Physics.PhysicalConstant.planck_constant_row
import Qpu.Physics.PhysicalConstant.scale

namespace Transmon
open PhysicalConstant

/-- E_C/h for a shunt of `C` attofarads lies in [f, f + 1) MHz: e²/(2Ch) = elementary_charge²·10⁴/(2·C·planck_constant) Hz -/
def chargingScale : Nat := 10 ^ (scale planck_constant_row + atto - 2 * scale elementary_charge_row)

end Transmon
