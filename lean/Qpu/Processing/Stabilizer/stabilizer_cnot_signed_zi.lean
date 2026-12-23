import Qpu.Processing.Stabilizer.conjCnotSigned
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_signed_zi : conjCnotSigned (pz, pi) = (false, pz, pi) := by decide

end Qpu.Verify.Stabilizer
