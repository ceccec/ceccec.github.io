import Qpu.Information.PhysicalQubit.Transmon.chargingScale
import Qpu.Physics.PhysicalConstant.elementary_charge
import Qpu.Physics.PhysicalConstant.mega
import Qpu.Physics.PhysicalConstant.planck_constant

namespace Transmon
open PhysicalConstant

def charging (C f : Nat) : Prop :=
  f * 10 ^ mega * (2 * C * planck_constant) ≤ elementary_charge * elementary_charge * chargingScale ∧ elementary_charge * elementary_charge * chargingScale < (f + 1) * 10 ^ mega * (2 * C * planck_constant)
instance (C f : Nat) : Decidable (charging C f) := by unfold charging; infer_instance


end Transmon
