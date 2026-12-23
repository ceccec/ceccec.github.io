import Qpu.General.Vocabulary.I

namespace CirqBridge

/-- At `t = 1` the simulator's power of a gate is the gate itself: `P₊ - P₋ = G`, since `e^{iπ} = -1`. From Mathlib's `mul_one`,
`Complex.exp_pi_mul_I`, `neg_one_smul`, `sub_eq_add_neg`, `smul_sub`, `add_sub_sub_cancel`, `two_smul`, `smul_smul`, `one_div`,
`inv_mul_cancel₀`, `two_ne_zero` and `one_smul`, with the instances `Nat.instAtLeastTwoHAddOfNat`, `CharZero.NeZero.two` and
`Complex.instCharZero`. -/
theorem involution_pow_one (G : A) : (1 / 2 : ℂ) • (1 + G) + exp (↑(Real.pi * 1) * I) • ((1 / 2 : ℂ) • (1 - G)) = G := by
  rw [mul_one, Complex.exp_pi_mul_I, neg_one_smul, ← sub_eq_add_neg, ← smul_sub, add_sub_sub_cancel, ← two_smul ℂ G, smul_smul,
    one_div, inv_mul_cancel₀ two_ne_zero, one_smul]

end CirqBridge
