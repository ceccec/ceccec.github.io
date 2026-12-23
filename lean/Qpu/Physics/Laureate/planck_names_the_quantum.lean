import Qpu.General.Lattice.energy
import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.planck
import Qpu.Physics.Laureate.surname
import Qpu.Physics.Laureate.work
import Qpu.Physics.Laureate.year
import Qpu.Physics.Laureate.year_1918
import Qpu.Physics.PhysicalConstant.bytes
import Qpu.Processing.Verify.MlKem.of

namespace Laureate

theorem planck_names_the_quantum : year year_1918 = 1918 ∧ surname planck = bytes "Planck" ∧
    holds (bytes "his discovery of energy quanta") (work planck) := by decide +kernel

end Laureate
/-- info: 'Laureate.planck_names_the_quantum' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.planck_names_the_quantum
