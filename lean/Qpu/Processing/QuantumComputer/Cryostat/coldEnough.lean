import Qpu.Physics.PhysicalConstant.boltzmann_constant
import Qpu.Physics.PhysicalConstant.planck_constant
import Qpu.Processing.QuantumComputer.Cryostat.kelvinScale

namespace Cryostat
open PhysicalConstant

def coldEnough (f T r : Nat) : Prop := r * boltzmann_constant * T * kelvinScale ≤ planck_constant * f

instance (f T r : Nat) : Decidable (coldEnough f T r) := by unfold coldEnough; infer_instance









end Cryostat
