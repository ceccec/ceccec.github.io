import Qpu.Processing.Stabilizer.conjCnot
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_zi : conjCnot (pz, pi) = (pz, pi) := by decide

end Qpu.Verify.Stabilizer
