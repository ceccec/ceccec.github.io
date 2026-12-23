import Qpu.General.Vocabulary.Hd
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Z

namespace Vocabulary

/-- 3.2.11 quantum operator: the Pauli operators X and Z are their own transpose, so they are observables. -/
theorem observable_symmetric : X.transpose = X ∧ Z.transpose = Z ∧ Hd.transpose = Hd := by decide

end Vocabulary
