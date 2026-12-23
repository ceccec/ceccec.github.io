import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

/-- Gauss's triangular sum: twice 0 + 1 + … + n is (n + 1) · n (2·T(4) = 4·5, 2·T(8) = 8·9, 2·T(7) = 7·8), the textbook meaning of the clay relations triangular k = qftGates k. From Mathlib's `Finset.sum_range_id_mul_two`, `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: clay-register) -/
theorem textbook_gauss_triangular (n : Nat) : (∑ i ∈ Finset.range (n + 1), i) * 2 = (n + 1) * n := by
  rw [Finset.sum_range_id_mul_two, add_tsub_cancel_right]
