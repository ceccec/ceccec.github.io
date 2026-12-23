import Qpu.Processing.QuantumGate.matS
import Qpu.Processing.QuantumGate.matZ

namespace Qpu.Verify.Gate

/-- S² = Z. -/
theorem s_squared_is_z : matS * matS = matZ := by decide

end Qpu.Verify.Gate
