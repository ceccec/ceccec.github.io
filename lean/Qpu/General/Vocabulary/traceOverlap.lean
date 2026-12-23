import Qpu.General.Lattice.n
import Qpu.Physics.Operator

namespace Vocabulary

/-- The overlap of two processes: the trace of the transpose of one times the other. -/
def traceOverlap (m n : Mat) : Int := (m.transpose.mul n).trace



end Vocabulary
