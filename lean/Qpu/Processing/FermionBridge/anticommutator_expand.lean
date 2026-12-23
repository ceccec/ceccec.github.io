
namespace FermionBridge

/-- The anticommutator of a sum and a difference: `(u + v)(u - v) + (u - v)(u + v) = 2u² - 2v²` in any ring. Each difference is
a sum with a negation (`sub_eq_add_neg`), both products expand (`mul_add`, `add_mul`, through `Distrib.leftDistribClass` and
`Distrib.rightDistribClass`), the signs leave the products (`mul_neg`, `neg_mul`, `neg_add`), the four sums regroup
(`add_add_add_comm`), and the cross terms cancel (`add_neg_cancel`, `neg_add_cancel`, `add_zero`, `zero_add`). -/
theorem anticommutator_expand (u v : A) :
    (u + v) * (u - v) + (u - v) * (u + v) = u * u + u * u - (v * v + v * v) := by
  simp only [sub_eq_add_neg, add_mul, mul_add, mul_neg, neg_mul, neg_add]
  rw [add_add_add_comm (u * u + v * u) (-(u * v) + -(v * v)), add_add_add_comm (u * u) (v * u), add_neg_cancel, add_zero,
    add_add_add_comm (-(u * v)) (-(v * v)), neg_add_cancel, zero_add]

end FermionBridge
