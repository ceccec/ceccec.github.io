import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

/-- a transfer of k units from a balance a holding them to a balance b conserves the total, (a − k) + (b + k) = a + b, the double-entry booking of one transfer (k = 1). From Mathlib's `tsub_add_cancel_of_le`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: verify-blockchain-transfer-once) -/
theorem textbook_blockchain_transfer_once (a b k : Nat) (h : k ≤ a) : (a - k) + (b + k) = a + b := by
  rw [Nat.add_comm b k, ← Nat.add_assoc, tsub_add_cancel_of_le h]
