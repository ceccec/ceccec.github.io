import Qpu.General.Vocabulary.I

namespace CirqBridge

/-- At `t = 0` the simulator's power of a gate is the identity: `P₊ + P₋ = 1`, since `e^0 = 1`. From Mathlib's
`MulZeroClass.mul_zero`, `Complex.ofReal_zero`, `MulZeroClass.zero_mul`, `Complex.exp_zero`, `one_smul`, `smul_add`,
`add_add_sub_cancel`, `two_smul`, `smul_smul`, `one_div`, `inv_mul_cancel₀` and `two_ne_zero`, with the instances
`Nat.instAtLeastTwoHAddOfNat`, `CharZero.NeZero.two` and `Complex.instCharZero`. -/
theorem involution_pow_zero (G : A) : (1 / 2 : ℂ) • (1 + G) + exp (↑(Real.pi * 0) * I) • ((1 / 2 : ℂ) • (1 - G)) = 1 := by
  rw [mul_zero, Complex.ofReal_zero, zero_mul, Complex.exp_zero, one_smul, ← smul_add, add_add_sub_cancel, ← two_smul ℂ (1 : A),
    smul_smul, one_div, inv_mul_cancel₀ two_ne_zero, one_smul]

end CirqBridge
