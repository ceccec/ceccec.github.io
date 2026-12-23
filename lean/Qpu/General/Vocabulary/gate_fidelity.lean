import Qpu.General.Vocabulary.Hd
import Qpu.General.Vocabulary.traceOverlap
import Qpu.Processing.QuantumGate.X

namespace Vocabulary

/-- 3.4.4 gate fidelity: the scaled Hadamard gate overlaps itself by four and a flip by two, so the flip is not that gate. -/
theorem gate_fidelity : traceOverlap Hd Hd = 4 ∧ traceOverlap Hd X = 2 := by decide

end Vocabulary
