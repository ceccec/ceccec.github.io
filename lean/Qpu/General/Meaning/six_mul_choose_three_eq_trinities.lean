import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.choose_eq_nat_choose
import Qpu.General.Meaning.six_mul_nat_choose_three

/-- Mixing textbooks in trinities, three at a time: six times the trinities of `t` textbooks is `t * (t - 1) * (t - 2)`,
for every `t`. The count the nested catalogue states for its textbooks is this law at their number. -/
theorem six_mul_choose_three_eq_trinities (t : Nat) : 6 * choose t 3 = t * (t - 1) * (t - 2) := by
  rw [choose_eq_nat_choose, six_mul_nat_choose_three]
