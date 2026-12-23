import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.n
import Qpu.General.Meaning.choose_eq_nat_choose
import Qpu.General.MlDsa.k

/-- Exact `O(k)` multiplicative binomial step, avoiding `O(2^n)` Pascal branching:
`(k + 1) * choose n (k + 1) = (n - k) * choose n k`
(`choose_eq_nat_choose`, `Nat.choose_succ_right_eq`, `Nat.mul_comm`). -/
theorem choose_fast_step (n k : Nat) : (k + 1) * choose n (k + 1) = (n - k) * choose n k := by
  rw [choose_eq_nat_choose, choose_eq_nat_choose, Nat.mul_comm (k + 1), Nat.mul_comm (n - k)]
  exact Nat.choose_succ_right_eq n k
