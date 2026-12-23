import Qpu.Processing.QuantumGate.g

namespace Qpu.Verify.MlKem

/-- A uniform distribution moved by a bijection is uniform. Proved with Mathlib's `PMF.ext`, `PMF.map_apply`,
`tsum_eq_single` with `SummationFilter.instLeAtTopUnconditional`, and `PMF.uniformOfFintype_apply`. -/
theorem uniform_shift {G : Type} [Fintype G] [Nonempty G] (f g : G → G)
    (hfg : ∀ x, f (g x) = x) (hgf : ∀ x, g (f x) = x) :
    (uniformOfFintype G).map f = uniformOfFintype G := by
  ext x
  rw [map_apply, tsum_eq_single (g x)]
  · simp [hfg]
  · intro y hy
    have : x ≠ f y := fun h => hy (by rw [h, hgf])
    simp [this]

end Qpu.Verify.MlKem
