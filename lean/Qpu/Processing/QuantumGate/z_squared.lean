import Qpu.Processing.QuantumGate.matI
import Qpu.Processing.QuantumGate.matZ

namespace Qpu.Verify.Gate

/-- Z² = I. -/
theorem z_squared : matZ * matZ = matI := by decide

end Qpu.Verify.Gate
