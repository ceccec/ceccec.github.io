import Qpu.General.Vocabulary.I

namespace CirqBridge

/-- A gate to the power `θ/π` with a global shift `s` carries the phase `e^{iπ (θ/π) s}`, which is `e^{iθ s}`: `Rx(θ)`, `X` to the
power `θ/π` with the shift `-1/2`, carries `e^{-iθ/2}`. From Mathlib's `mul_div_cancel₀` and `Real.pi_ne_zero`. -/
theorem shift_phase (θ s : ℝ) : exp (↑(Real.pi * (θ / Real.pi) * s) * I) = exp (↑(θ * s) * I) := by
  rw [mul_div_cancel₀ θ Real.pi_ne_zero]

end CirqBridge
