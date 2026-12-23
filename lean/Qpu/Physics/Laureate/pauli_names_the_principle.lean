import Qpu.General.Vocabulary.Pauli
import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.surname
import Qpu.Physics.Laureate.work
import Qpu.Physics.Laureate.year
import Qpu.Physics.Laureate.year_1945
import Qpu.Physics.PhysicalConstant.bytes
import Qpu.Processing.CircuitBasedQuantumComputing.pauli

namespace Laureate

theorem pauli_names_the_principle : year year_1945 = 1945 ∧ surname pauli = bytes "Pauli" ∧
    holds (bytes "also called the Pauli Principle") (work pauli) := by decide +kernel

end Laureate
/-- info: 'Laureate.pauli_names_the_principle' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.pauli_names_the_principle
