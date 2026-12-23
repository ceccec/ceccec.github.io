import Qpu.Processing.QuantumGate.matI
import Qpu.Processing.QuantumGate.matY

namespace Qpu.Verify.Gate

/-- Y² = I. -/
theorem y_squared : matY * matY = matI := by decide

end Qpu.Verify.Gate
