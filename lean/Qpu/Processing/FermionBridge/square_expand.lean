
namespace FermionBridge

/-- The square of a sum of anticommuting elements: `(u + v)² = u² + v²` whenever `uv = -vu`. The square expands (`add_mul`,
`mul_add`, through `Distrib.rightDistribClass` and `Distrib.leftDistribClass`), and with `uv = -vu` the cross terms cancel
(`add_assoc`, `neg_add_cancel_left`). -/
theorem square_expand (u v : A) (h : u * v = -(v * u)) : (u + v) * (u + v) = u * u + v * v := by
  rw [add_mul, mul_add, mul_add, h, add_assoc, neg_add_cancel_left]

end FermionBridge
