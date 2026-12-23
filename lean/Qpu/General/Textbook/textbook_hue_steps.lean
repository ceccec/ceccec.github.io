import Qpu.General.Lattice.n
import Qpu.General.Sha2

/-- n hues equally spaced by a step s cover n·s degrees, so sixteen hues 45° apart make 16 · 45 = 720 = 2 · 360, two turns of the circle: the sum of a constant step. From Mathlib's `Finset.sum_const`, `Finset.card_range`, `smul_eq_mul` (examples: css-rays) -/
theorem textbook_hue_steps (n step : Nat) : ∑ _i ∈ Finset.range n, step = n * step := by
  rw [Finset.sum_const, Finset.card_range, smul_eq_mul]
