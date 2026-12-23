import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w

/-- a waiting price never falls as a task gets slower or hotter: truncated subtraction of the budget is monotone and sums of monotone terms are monotone. From Mathlib's `add_le_add`, `tsub_le_tsub_right`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `covariant_swap_add_of_covariant_add` and `Nat.instOrderedSub` (examples: repository-penalty-waiting, repository-timed) -/
theorem textbook_penalty_time_heat_monotone (b w w' c c' : ℕ) (hw : w ≤ w') (hc : c ≤ c') : (w - b) + (c - b) ≤ (w' - b) + (c' - b) :=
  add_le_add (tsub_le_tsub_right hw b) (tsub_le_tsub_right hc b)
