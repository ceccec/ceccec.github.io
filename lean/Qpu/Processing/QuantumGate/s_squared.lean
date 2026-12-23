import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.S
import Qpu.Processing.QuantumGate.Z

namespace QuantumGate

/-- S squared is Z -/
theorem s_squared : Same 2 (mm 2 S S) Z := by decide

end QuantumGate
