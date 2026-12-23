import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.S
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Z

namespace QuantumGate

/-- X, Z and S are unitary: U · U† = I -/
theorem paulis_unitary : Same 2 (mm 2 X (dag X)) idm ∧ Same 2 (mm 2 Z (dag Z)) idm ∧ Same 2 (mm 2 S (dag S)) idm := by decide

end QuantumGate
