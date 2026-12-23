import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.w

/-- 30 digits of w qubits, the version digit none and the variant digit w − 2 hold 31w − 2 = 32w − w − 2 qubits at every width w ≥ 2. From Mathlib's `add_zero`, `add_tsub_assoc_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le` (examples: processor-register) -/
theorem textbook_register_held (w : Nat) (h : 2 ≤ w) : 30 * w + 0 + (w - 2) = 32 * w - w - 2 := by
  rw [add_zero, ← add_tsub_assoc_of_le h]
  congr 1
  omega
