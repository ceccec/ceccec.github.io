import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

/-- the converse of textbook_blockchain_transfer_once, proved. From Mathlib's `tsub_add_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `add_right_cancel`, `instIsRightCancelAddOfAddRightReflectLE`, `addRightReflectLE_of_addLeftReflectLE`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `add_assoc` and `add_comm` (examples: verify-blockchain-transfer-once) -/
@[reflection] theorem textbook_blockchain_transfer_once_converse (a b k : Nat) : ((a - k) + (b + k) = a + b) → (k ≤ a) :=
  fun hc => tsub_add_cancel_iff_le.mp (add_right_cancel (b := b) (by rw [add_assoc, add_comm k b]; exact hc))
