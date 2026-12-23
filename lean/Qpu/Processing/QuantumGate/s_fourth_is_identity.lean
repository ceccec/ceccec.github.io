import Qpu.Processing.QuantumGate.matI
import Qpu.Processing.QuantumGate.matS

namespace Qpu.Verify.Gate

/-- S⁴ = I. -/
theorem s_fourth_is_identity : (matS * matS) * (matS * matS) = matI := by decide

end Qpu.Verify.Gate
