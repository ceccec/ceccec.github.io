import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

/-- NISTIR 8202 §3.7 Chaining Blocks: of n blocks with the i-th altered, the i before it still link and the n − i from it onward are evident, at least the altered block itself: i + (n − i) = n and 0 < n − i. From Mathlib's `add_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `le_of_lt`, `tsub_pos_of_lt` and `Nat.instCanonicallyOrderedAdd` (examples: verify-blockchain-tampered) -/
theorem textbook_blockchain_tamper_evident (n i : ℕ) (h : i < n) : i + (n - i) = n ∧ 0 < n - i :=
  ⟨add_tsub_cancel_of_le (le_of_lt h), tsub_pos_of_lt h⟩
