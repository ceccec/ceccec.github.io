import Qpu.Processing.QuantumGate.matI
import Qpu.Processing.QuantumGate.matX

namespace Qpu.Verify.Gate

/-- X² = I. -/
theorem x_squared : matX * matX = matI := by decide

end Qpu.Verify.Gate
