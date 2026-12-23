import Qpu.Physics.Laureate.aspect
import Qpu.Physics.Laureate.clauser
import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.knownName
import Qpu.Physics.Laureate.work
import Qpu.Physics.Laureate.zeilinger
import Qpu.Physics.PhysicalConstant.bytes
import Qpu.Processing.Verify.MlKem.of

namespace Laureate

theorem bell_named_but_not_a_laureate : holds (bytes "violation of Bell inequalities") (work aspect) ∧
    holds (bytes "Bell") (knownName aspect) = false ∧ holds (bytes "Bell") (knownName clauser) = false ∧
    holds (bytes "Bell") (knownName zeilinger) = false := by decide +kernel

end Laureate
/-- info: 'Laureate.bell_named_but_not_a_laureate' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.bell_named_but_not_a_laureate
