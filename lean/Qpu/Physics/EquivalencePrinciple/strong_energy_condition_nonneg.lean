
namespace Qpu.Physics.EquivalencePrinciple

/-- Strong Energy Condition for non-negative energy density `rho ≥ 0` and non-negative pressure `p ≥ 0`:
`0 ≤ rho + (p + p + p)` (i.e. `rho + 3p ≥ 0`), so gravitational focusing is non-repulsive.
Proved with Mathlib's `add_nonneg` and `Rat.instAddLeftMono`. -/
theorem strong_energy_condition_nonneg (rho p : ℚ) (hrho : 0 ≤ rho) (hp : 0 ≤ p) :
    0 ≤ rho + (p + p + p) :=
  add_nonneg hrho (add_nonneg (add_nonneg hp hp) hp)

end Qpu.Physics.EquivalencePrinciple
