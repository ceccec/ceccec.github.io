import Qpu.Physics.PhysicalConstant.avogadro_constant
import Qpu.Physics.PhysicalConstant.avogadro_constant_row
import Qpu.Physics.PhysicalConstant.exponent
import Qpu.Physics.PhysicalConstant.fraction_digits

namespace PhysicalConstant

/-- The three remaining defining constants of the SI, fixed exactly by the 26th CGPM and carried in the CODATA listing with
    "(exact)" in the uncertainty column: the Avogadro constant, the caesium hyperfine transition frequency that defines the
    second, and the luminous efficacy that defines the candela. Each is read out of its own published row rather than typed,
    and a positive exponent is stated as its mantissa, fractional digits and exponent, since scale sums the two and means
    nothing above one (the Josephson constant is the worked example). -/
theorem avogadro_constant_value : avogadro_constant = 602214076 ∧ fraction_digits avogadro_constant_row = 8 ∧
    exponent avogadro_constant_row = 23 := by decide +kernel

end PhysicalConstant
