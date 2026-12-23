import Qpu.General.Vocabulary.Pauli
import Qpu.Physics.Laureate.named
import Qpu.Physics.PhysicalConstant.bytes

namespace Laureate

theorem named_ten : named.length = 10 ∧ named = [bytes "Planck", bytes "Pauli", bytes "Josephson",
    bytes "Klitzing", bytes "Aspect", bytes "Clauser", bytes "Zeilinger", bytes "Clarke", bytes "Devoret",
    bytes "Martinis"] := by decide +kernel

end Laureate
/-- info: 'Laureate.named_ten' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.named_ten
