
namespace Qpu.Physics.EquivalencePrinciple

/-- Weak Equivalence Principle (mass cancellation): whenever inertial mass equals gravitational mass (`m_i = m_g ≠ 0`),
the Newtonian gravitational acceleration `a = G * M / (r * r)` is strictly independent of the test body's mass.
Proved with Mathlib's `mul_div_right_comm`, `mul_comm`, `mul_left_cancel₀`, `IsCancelMulZero.toIsLeftCancelMulZero`,
`IsDomain.toIsCancelMulZero` and `Rat.isDomain`. -/
theorem weak_equivalence_mass_cancels (G M r m_i m_g a : ℚ)
    (hm : m_i ≠ 0) (heq : m_i = m_g) (hforce : m_i * a = G * M * m_g / (r * r)) :
    a = G * M / (r * r) := by
  rw [← heq, mul_div_right_comm, mul_comm (G * M / (r * r)) m_i] at hforce
  exact mul_left_cancel₀ hm hforce

end Qpu.Physics.EquivalencePrinciple
