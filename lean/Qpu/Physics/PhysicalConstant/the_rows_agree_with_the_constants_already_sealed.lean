import Qpu.Physics.PhysicalConstant.atomic_unit_of_charge_row
import Qpu.Physics.PhysicalConstant.boltzmann_constant
import Qpu.Physics.PhysicalConstant.electron_volt_row
import Qpu.Physics.PhysicalConstant.elementary_charge
import Qpu.Physics.PhysicalConstant.hertz_joule_relationship_row
import Qpu.Physics.PhysicalConstant.inverse_meter_hertz_relationship_row
import Qpu.Physics.PhysicalConstant.kelvin_joule_relationship_row
import Qpu.Physics.PhysicalConstant.mantissa
import Qpu.Physics.PhysicalConstant.natural_unit_of_velocity_row
import Qpu.Physics.PhysicalConstant.planck_constant
import Qpu.Physics.PhysicalConstant.speed_of_light_in_vacuum

namespace PhysicalConstant

/-- Discovered and fixed through other products: every new row that restates a constant the product
already sealed must agree with it exactly, so the table's own internal consistency checks the parse
rather than a second transcription. A disagreement here names the row that drifted. -/
theorem the_rows_agree_with_the_constants_already_sealed :
    mantissa atomic_unit_of_charge_row = elementary_charge
      ∧ mantissa electron_volt_row = elementary_charge
      ∧ mantissa hertz_joule_relationship_row = planck_constant
      ∧ mantissa kelvin_joule_relationship_row = boltzmann_constant
      ∧ mantissa natural_unit_of_velocity_row = speed_of_light_in_vacuum
      ∧ mantissa inverse_meter_hertz_relationship_row = speed_of_light_in_vacuum := by decide +kernel

end PhysicalConstant
