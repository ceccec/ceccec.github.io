import Qpu.General.MlDsa.k

namespace Iso

/-- ISO/IEC 25051:2014: evaluating the three RUSP deliverables across `k` quality verdicts spans `k ^ 3`
outcomes (`Fintype.card_fun`, `Fintype.card_fin`). -/
theorem rusp_quality_verdicts (k : Nat) :
    Fintype.card (Fin 3 → Fin k) = k ^ 3 := by
  simp only [Fintype.card_fun, Fintype.card_fin]

end Iso
