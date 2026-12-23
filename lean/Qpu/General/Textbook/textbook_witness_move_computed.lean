import Qpu.General.MlDsa.k

/-- the coins of a witness move are computed from the move: for every k ≥ 1 the step down from 2k to 2(k − 1) pays 1, the step up to 2(k + 1) collects 1, and the net is 0. From Mathlib's `mul_tsub`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `LE.total`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `tsub_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `add_tsub_cancel_left` and `mul_one` (examples: verify-witness-move, verify-witness-move-110) -/
theorem textbook_witness_move_computed (k : ℕ) (h : 1 ≤ k) : (2 * k - 2 * (k - 1)) / 2 = 1 ∧ (2 * (k + 1) - 2 * k) / 2 = 1 ∧ (2 * (k + 1) - 2 * k) / 2 - (2 * k - 2 * (k - 1)) / 2 = 0 := by
  rw [← mul_tsub, ← mul_tsub, tsub_tsub_cancel_of_le h, add_tsub_cancel_left, mul_one]
  exact ⟨rfl, rfl, rfl⟩
