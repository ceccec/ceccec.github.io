import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w

/-- a task within the budget, on the wall and on the CPU, is free: each overrun truncates to zero. From Mathlib's `tsub_eq_zero_of_le`, `add_zero`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-penalty-under-budget) -/
theorem textbook_penalty_free_under_budget (b w c : ℕ) (hw : w ≤ b) (hc : c ≤ b) : (w - b) + (c - b) = 0 := by
  rw [tsub_eq_zero_of_le hw, tsub_eq_zero_of_le hc, add_zero]
