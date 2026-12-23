import Qpu.General.Vocabulary.I

namespace CirqBridge

/-- A global phase changes no probability: `‖e^{iθ} a‖ = ‖a‖`, so two states that agree up to a global phase give every outcome the
same probability `‖a‖²`, which is why a state Stim's tableau fixes up to its phase is compared up to that phase. From Mathlib's
`norm_mul`, `Complex.norm_exp_ofReal_mul_I` and `one_mul`, with the instance `NormedDivisionRing.toNormMulClass`. -/
theorem global_phase_invisible (θ : ℝ) (a : ℂ) : ‖exp (↑θ * I) * a‖ = ‖a‖ := by
  rw [norm_mul, Complex.norm_exp_ofReal_mul_I, one_mul]

end CirqBridge
