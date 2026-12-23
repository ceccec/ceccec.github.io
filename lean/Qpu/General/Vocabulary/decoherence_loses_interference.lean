import Qpu.General.Vocabulary.e0
import Qpu.General.Vocabulary.mixes
import Qpu.General.Vocabulary.weights

namespace Vocabulary

/-- 3.2.19 decoherence: with the phase lost between the two gates the outcomes are even, where coherence gave one outcome only. -/
theorem decoherence_loses_interference :
    mixes (weights (Hd.apply e0)) = (2, 2) ∧ weights (Hd.apply (Hd.apply e0)) = (4, 0) := by decide

end Vocabulary
