import Qpu.General.Vocabulary.I

namespace CirqBridge

/-- The simulator raises `S = diag(1, i)` entry by entry through the principal logarithm, `i^t = e^{t log i}`, and Cirq writes
`S**t` as `ZPowGate(t/2)`, `diag(1, e^{iπt/2})`: the two agree, since `log i = iπ/2`. From Mathlib's `Complex.cpow_def_of_ne_zero`,
`Complex.I_ne_zero`, `Complex.log_I`, `Complex.ofReal_div`, `Complex.ofReal_mul`, `Complex.ofReal_ofNat`, `mul_right_comm` and
`div_mul_eq_mul_div`, with the instance `Nat.instAtLeastTwoHAddOfNat`. -/
theorem s_power (t : ℝ) : I ^ (t : ℂ) = exp (↑(Real.pi * t / 2) * I) := by
  rw [Complex.cpow_def_of_ne_zero Complex.I_ne_zero, Complex.log_I, Complex.ofReal_div, Complex.ofReal_mul, Complex.ofReal_ofNat,
    mul_right_comm, div_mul_eq_mul_div]

end CirqBridge
