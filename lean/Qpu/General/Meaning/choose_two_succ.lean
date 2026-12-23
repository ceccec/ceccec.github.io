import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.choose_eq_nat_choose

/-- One more textbook mixes with every textbook already there: `choose (t + 1) 2 = choose t 2 + t`, for every `t`. -/
theorem choose_two_succ (t : Nat) : choose (t + 1) 2 = choose t 2 + t := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose, Nat.choose_succ_succ, Nat.choose_one_right, Nat.add_comm]
