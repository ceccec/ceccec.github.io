import Qpu.General.Lattice.quantum
import Qpu.Physics.Laureate.aspect
import Qpu.Physics.Laureate.clauser
import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.surname
import Qpu.Physics.Laureate.work
import Qpu.Physics.Laureate.year
import Qpu.Physics.Laureate.year_2022
import Qpu.Physics.Laureate.zeilinger
import Qpu.Physics.PhysicalConstant.bytes

namespace Laureate

theorem entangled_photons_shared : year year_2022 = 2022 ∧
    [surname aspect, surname clauser, surname zeilinger] = [bytes "Aspect", bytes "Clauser", bytes "Zeilinger"] ∧
    work aspect = work clauser ∧ work clauser = work zeilinger ∧
    holds (bytes "pioneering quantum information science") (work aspect) := by decide +kernel

end Laureate
/-- info: 'Laureate.entangled_photons_shared' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.entangled_photons_shared
