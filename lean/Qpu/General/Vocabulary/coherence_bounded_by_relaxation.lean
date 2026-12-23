import Qpu.General.MlDsa.omega
import Qpu.General.Vocabulary.twiceDephasing

namespace Vocabulary

/-- 3.2.20 coherence time: twice the dephasing rate is at least the relaxation rate, so the coherence time is at most twice the relaxation time. -/
theorem coherence_bounded_by_relaxation (relaxation pure : Nat) :
    relaxation ≤ twiceDephasing relaxation pure ∧ (twiceDephasing relaxation pure = relaxation ↔ pure = 0) := by
  simp only [twiceDephasing]; omega

end Vocabulary
