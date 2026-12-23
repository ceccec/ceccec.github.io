import Qpu.General.Vocabulary.I
import Qpu.General.Vocabulary.traceOverlap
import Qpu.Processing.QuantumGate.X

namespace Vocabulary

/-- 3.3.12 process fidelity: a process overlaps itself by the dimension, and the identity does not overlap a flip. -/
theorem process_fidelity : traceOverlap I I = 2 ∧ traceOverlap X X = 2 ∧ traceOverlap I X = 0 := by decide

end Vocabulary
