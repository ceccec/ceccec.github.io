import Qpu.Physics.EnergyGap.boltzmann
import Qpu.Physics.EnergyGap.thermal

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem thermal_eq_mul (millikelvin : Nat) : thermal millikelvin = 1380649 * millikelvin * 10 := by
  rw [thermal, boltzmann, PhysicalConstant.boltzmann_constant_value.1]
