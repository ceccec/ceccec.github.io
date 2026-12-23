import Qpu.General.Lattice.n
import Qpu.General.MlKem.q
import Qpu.Physics.HilbertSpace.i

/-- royalty shares f·q, f·q², … over any number of levels sum to at most f · q/(1 − q) for 0 ≤ q < 1, so the shares stay under the fee. From Mathlib's `Finset.mul_sum`, `mul_le_mul_of_nonneg_left`, `geom_sum_Ico_le_of_lt_one`, `Rat.instPosMulMono` and `Rat.instIsStrictOrderedRing` (examples: stripe-royalty) -/
theorem textbook_royalty_fractal (f q : ℚ) (n : Nat) (hf : 0 ≤ f) (h0 : 0 ≤ q) (h1 : q < 1) :
    ∑ i ∈ Finset.Ico 1 n, f * q ^ i ≤ f * (q ^ 1 / (1 - q)) := by
  rw [← Finset.mul_sum]
  exact mul_le_mul_of_nonneg_left (geom_sum_Ico_le_of_lt_one h0 h1) hf
