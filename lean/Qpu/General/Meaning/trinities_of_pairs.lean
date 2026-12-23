import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.choose_eq_nat_choose

/-- A trinity is formed by two pairs interacting as one: the two pairs share one member, and through it they are one.
Among `t` things, choose the member the pairs share and then the pair of the other two: `t * choose (t - 1) 2`
trinities. Every three things form three of them, one for each member the two pairs can share, so the trinities are
three times the triples, for every `t`. -/
theorem trinities_of_pairs (t : Nat) : t * choose (t - 1) 2 = 3 * choose t 3 := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose]
  cases t with
  | zero => rfl
  | succ m => rw [Nat.add_sub_cancel, Nat.add_one_mul_choose_eq m 2, Nat.mul_comm]
