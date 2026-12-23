import Qpu.General.Sha3.w
import Qpu.Processing.QuantumProcessor.Layers.edges

/-- each edge is cut by a random assignment with probability one half, so the expected cut is half the total weight by linearity (16.875 of 33.75). From Mathlib's `Finset.sum_mul` (examples: algorithm-qaoa) -/
theorem textbook_qaoa_random_cut {ι : Type*} (edges : Finset ι) (w : ι → ℚ) : ∑ e ∈ edges, w e * (1 / 2) = (∑ e ∈ edges, w e) * (1 / 2) :=
  (Finset.sum_mul edges w (1 / 2)).symm
