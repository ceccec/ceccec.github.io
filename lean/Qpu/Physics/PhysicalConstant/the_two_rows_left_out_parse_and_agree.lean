import Qpu.Physics.PhysicalConstant.conventional_josephson_row
import Qpu.Physics.PhysicalConstant.electron_volt_joule_relationship_row
import Qpu.Physics.PhysicalConstant.elementary_charge
import Qpu.Physics.PhysicalConstant.exponent
import Qpu.Physics.PhysicalConstant.fraction_digits
import Qpu.Physics.PhysicalConstant.josephson_constant
import Qpu.Physics.PhysicalConstant.mantissa
import Qpu.Physics.PhysicalConstant.scale

namespace PhysicalConstant

/-- The two rows left out of the first pass, parsed by the same gate: the conventional Josephson
constant is a positive-exponent row, so its fraction digits and exponent are read apart, and the
electron volt to joule relationship restates the elementary charge exactly. -/
theorem the_two_rows_left_out_parse_and_agree :
    mantissa conventional_josephson_row = 4835979
      ∧ fraction_digits conventional_josephson_row = 1
      ∧ exponent conventional_josephson_row = 9
      ∧ mantissa electron_volt_joule_relationship_row = 1602176634
      ∧ scale electron_volt_joule_relationship_row = 28
      ∧ mantissa electron_volt_joule_relationship_row = elementary_charge
      ∧ mantissa conventional_josephson_row ≠ josephson_constant := by decide +kernel

end PhysicalConstant
