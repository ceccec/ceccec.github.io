import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w

/-- the waiting price has no cliff: truncated subtraction (ℕ among its models) is 1-Lipschitz, (w + e) − b ≤ (w − b) + e, so e more milliseconds on the wall raise the price, beside any other charge c, by at most e, at the budget as everywhere. From Mathlib's `add_le_add_right` and `add_tsub_le_tsub_add` (examples: repository-penalty-no-cliff) -/
theorem textbook_penalty_no_cliff {α : Type*} [Preorder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftMono α]
    (b w e c : α) : c + (w + e - b) ≤ c + (w - b + e) :=
  add_le_add_right add_tsub_le_tsub_add c
