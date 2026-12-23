import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.knownName
import Qpu.Physics.Laureate.surname
import Qpu.Physics.Laureate.von_klitzing
import Qpu.Physics.Laureate.work
import Qpu.Physics.Laureate.year
import Qpu.Physics.Laureate.year_1985
import Qpu.Physics.PhysicalConstant.bytes

namespace Laureate

theorem klitzing_names_the_quantized_hall : year year_1985 = 1985 ∧
    knownName von_klitzing = bytes "Klaus von Klitzing" ∧ surname von_klitzing = bytes "Klitzing" ∧
    holds (bytes "the quantized Hall effect") (work von_klitzing) := by decide +kernel

end Laureate
/-- info: 'Laureate.klitzing_names_the_quantized_hall' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.klitzing_names_the_quantized_hall
