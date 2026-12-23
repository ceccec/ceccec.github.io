import Qpu.Processing.Stabilizer.conjCnot
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_iz : conjCnot (pi, pz) = (pz, pz) := by decide

end Qpu.Verify.Stabilizer
