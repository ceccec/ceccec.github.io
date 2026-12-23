import Qpu.General.Lattice.energy
import Qpu.Physics.Laureate.clarke
import Qpu.Physics.Laureate.devoret
import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.martinis
import Qpu.Physics.Laureate.surname
import Qpu.Physics.Laureate.work
import Qpu.Physics.Laureate.year
import Qpu.Physics.Laureate.year_2025
import Qpu.Physics.PhysicalConstant.bytes

namespace Laureate

theorem circuit_quantisation_shared : year year_2025 = 2025 ∧
    [surname clarke, surname devoret, surname martinis] = [bytes "Clarke", bytes "Devoret", bytes "Martinis"] ∧
    work clarke = work martinis ∧
    holds (bytes "energy quantisation in an electric circuit") (work clarke) := by decide +kernel

end Laureate
/-- info: 'Laureate.circuit_quantisation_shared' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.circuit_quantisation_shared
