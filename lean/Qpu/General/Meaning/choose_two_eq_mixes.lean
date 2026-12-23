import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.choose_eq_nat_choose

/-- Mixing textbooks two at a time: `t` textbooks give `t * (t - 1) / 2` mixes, for every `t`. The count the nested
catalogue states for its textbooks is this law at their number. -/
theorem choose_two_eq_mixes (t : Nat) : choose t 2 = t * (t - 1) / 2 := by
  rw [choose_eq_nat_choose, Nat.choose_two_right]
