import Qpu.General.Vocabulary.I

namespace CirqBridge

/-- Cirq's eigen gate with eigenvalue exponents `0` on the projector `P₊ = (1 + G)/2` and `1` on `P₋ = (1 - G)/2` and global shift
`s`, which is how Cirq defines `XPowGate`, `YPowGate`, `ZPowGate`, `HPowGate`, `CZPowGate`, `CXPowGate`, `SwapPowGate` and
`CCXPowGate`, is the simulator's power of a gate that squares to the identity, `P₊ + e^{iπt} P₋`, times the global phase
`e^{iπts}` the circuit door carries. From Mathlib's `smul_add`, `smul_smul`, `zero_add`, `mul_add`, `mul_one`,
`Complex.ofReal_add`, `add_mul`, `Complex.exp_add` and `mul_comm`, with the instances `Nat.instAtLeastTwoHAddOfNat`,
`Distrib.leftDistribClass` and `Distrib.rightDistribClass`. -/
theorem cirq_eigen_gate (G : A) (t s : ℝ) :
    exp (↑(Real.pi * t * (0 + s)) * I) • ((1 / 2 : ℂ) • (1 + G)) + exp (↑(Real.pi * t * (1 + s)) * I) • ((1 / 2 : ℂ) • (1 - G)) =
      exp (↑(Real.pi * t * s) * I) • ((1 / 2 : ℂ) • (1 + G) + exp (↑(Real.pi * t) * I) • ((1 / 2 : ℂ) • (1 - G))) := by
  rw [smul_add (exp (↑(Real.pi * t * s) * I)), smul_smul (exp (↑(Real.pi * t * s) * I)) (exp (↑(Real.pi * t) * I)), zero_add,
    mul_add, mul_one, Complex.ofReal_add, add_mul, Complex.exp_add, mul_comm (exp (↑(Real.pi * t) * I))]

end CirqBridge
