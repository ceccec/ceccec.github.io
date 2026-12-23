import Qpu.Physics.Laureate.ascending
import Qpu.Physics.Laureate.years

namespace Laureate

theorem records_ascend : ascending years = true ∧ years.length = 6 := by decide +kernel

end Laureate
/-- info: 'Laureate.records_ascend' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.records_ascend
