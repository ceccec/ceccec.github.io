import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.H

namespace QuantumGate

/-- Hadamard squared is twice the identity: H · H = 2 · I -/
theorem h_squared : Same 2 (mm 2 H H) (smul 2 idm) := by decide

end QuantumGate
