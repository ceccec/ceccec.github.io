import Qpu.Physics.Laureate.aspect
import Qpu.Physics.Laureate.clarke
import Qpu.Physics.Laureate.clauser
import Qpu.Physics.Laureate.devoret
import Qpu.Physics.Laureate.josephson
import Qpu.Physics.Laureate.martinis
import Qpu.Physics.Laureate.planck
import Qpu.Physics.Laureate.surname
import Qpu.Physics.Laureate.von_klitzing
import Qpu.Physics.Laureate.zeilinger
import Qpu.Processing.CircuitBasedQuantumComputing.pauli

namespace Laureate

/-- the surnames these rows authorise, in the order their records stand in the response -/
def named : List (List UInt8) :=
  [surname planck, surname pauli, surname josephson, surname von_klitzing, surname aspect, surname clauser,
    surname zeilinger, surname clarke, surname devoret, surname martinis]

end Laureate
