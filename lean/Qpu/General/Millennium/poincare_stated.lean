
namespace Millennium

/-- The Poincaré conjecture stated on Mathlib's `SimplyConnectedSpace`, `ChartedSpace`, `CompactSpace` and `Metric.sphere`, witnessed by
`em`: it holds or fails. Solved by Perelman; not yet formalised. Its instances rest on Mathlib's `PiLp.innerProductSpace._proof_1` and
`fact_one_le_two_ennreal`. -/
theorem poincare_stated : PoincareConjecture ∨ ¬PoincareConjecture := em _

end Millennium
