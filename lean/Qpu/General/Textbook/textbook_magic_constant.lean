import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

/-- the entries 0, 1, …, n² of an order-n magic square sum to n²(n² + 1)/2, so each of its n rows sums to the magic constant n(n² + 1)/2 (Σ₁⁹ = 45 and 45/3 = 15 for n = 3). From Mathlib's `Finset.sum_range_id_mul_two` (examples: clay-register) -/
theorem textbook_magic_constant (n : Nat) : (∑ i ∈ Finset.range (n ^ 2 + 1), i) * 2 = (n ^ 2 + 1) * n ^ 2 := by
  rw [Finset.sum_range_id_mul_two, Nat.add_sub_cancel]
