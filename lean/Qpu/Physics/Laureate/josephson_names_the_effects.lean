import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.josephson
import Qpu.Physics.Laureate.portion
import Qpu.Physics.Laureate.sortOrder
import Qpu.Physics.Laureate.surname
import Qpu.Physics.Laureate.work
import Qpu.Physics.Laureate.year
import Qpu.Physics.Laureate.year_1973
import Qpu.Physics.PhysicalConstant.bytes

namespace Laureate

theorem josephson_names_the_effects : year year_1973 = 1973 ∧ surname josephson = bytes "Josephson" ∧
    sortOrder josephson = 3 ∧ portion josephson = bytes "1/2" ∧
    holds (bytes "generally known as the Josephson effects") (work josephson) := by decide +kernel

end Laureate
/-- info: 'Laureate.josephson_names_the_effects' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.josephson_names_the_effects
