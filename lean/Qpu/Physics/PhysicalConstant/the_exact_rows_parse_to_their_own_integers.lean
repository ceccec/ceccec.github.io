import Qpu.Physics.PhysicalConstant.atomic_unit_of_charge_row
import Qpu.Physics.PhysicalConstant.conventional_von_klitzing_row
import Qpu.Physics.PhysicalConstant.electron_volt_row
import Qpu.Physics.PhysicalConstant.hertz_joule_relationship_row
import Qpu.Physics.PhysicalConstant.inverse_meter_hertz_relationship_row
import Qpu.Physics.PhysicalConstant.kelvin_joule_relationship_row
import Qpu.Physics.PhysicalConstant.mantissa
import Qpu.Physics.PhysicalConstant.natural_unit_of_velocity_row
import Qpu.Physics.PhysicalConstant.scale
import Qpu.Physics.PhysicalConstant.standard_acceleration_of_gravity_row
import Qpu.Physics.PhysicalConstant.standard_atmosphere_row
import Qpu.Physics.PhysicalConstant.standard_state_pressure_row

namespace PhysicalConstant

/-- The gate: each new row parses to its own integer and scale, decided by the parser the product
already carries, so no value is typed and the row stays the committee's own line. -/
theorem the_exact_rows_parse_to_their_own_integers :
    mantissa atomic_unit_of_charge_row = 1602176634 ∧ scale atomic_unit_of_charge_row = 28
      ∧ mantissa conventional_von_klitzing_row = 25812807 ∧ scale conventional_von_klitzing_row = 3
      ∧ mantissa electron_volt_row = 1602176634 ∧ scale electron_volt_row = 28
      ∧ mantissa hertz_joule_relationship_row = 662607015 ∧ scale hertz_joule_relationship_row = 42
      ∧ mantissa inverse_meter_hertz_relationship_row = 299792458
      ∧ mantissa kelvin_joule_relationship_row = 1380649 ∧ scale kelvin_joule_relationship_row = 29
      ∧ mantissa natural_unit_of_velocity_row = 299792458
      ∧ mantissa standard_acceleration_of_gravity_row = 980665
      ∧ mantissa standard_atmosphere_row = 101325
      ∧ mantissa standard_state_pressure_row = 100000 := by decide +kernel

end PhysicalConstant
