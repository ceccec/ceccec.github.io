import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.choose_eq_nat_choose

/-- One more textbook joins every pair already there into a new trinity: `choose (t + 1) 3 = choose t 3 + choose t 2`,
for every `t`. Pairs and trinities are one ladder. -/
theorem choose_three_succ (t : Nat) : choose (t + 1) 3 = choose t 3 + choose t 2 := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose, choose_eq_nat_choose, Nat.choose_succ_succ, Nat.add_comm]
