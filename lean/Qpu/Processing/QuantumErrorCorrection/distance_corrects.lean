import Qpu.General.MlDsa.omega

namespace QuantumErrorCorrection

/-- at distance d ≥ 2t + 1, two error patterns of weight at most t never span d: a code of that distance corrects t errors -/
theorem distance_corrects (d t e₁ e₂ : Nat) (h : 2 * t + 1 ≤ d) (h₁ : e₁ ≤ t) (h₂ : e₂ ≤ t) : e₁ + e₂ < d := by omega

end QuantumErrorCorrection
