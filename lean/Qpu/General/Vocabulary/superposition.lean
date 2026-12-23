import Qpu.General.Vocabulary.e0
import Qpu.General.Vocabulary.e1

namespace Vocabulary

/-- 3.2.8 quantum superposition: the Hadamard gate takes a basis state to a state with both amplitudes, equal. -/
theorem superposition : Hd.apply e0 = (1, 1) ∧ Hd.apply e1 = (1, -1) := by decide

end Vocabulary
