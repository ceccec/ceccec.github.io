import Qpu.Physics.PhysicalConstant.boltzmann_constant_row
import Qpu.Physics.PhysicalConstant.micro
import Qpu.Physics.PhysicalConstant.planck_constant_row
import Qpu.Physics.PhysicalConstant.scale

namespace Cryostat
open PhysicalConstant

def kelvinScale : Nat := 10 ^ (scale planck_constant_row - scale boltzmann_constant_row - micro)

end Cryostat
