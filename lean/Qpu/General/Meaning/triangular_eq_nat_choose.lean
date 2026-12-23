import Qpu.General.Combinatorics.triangular
import Qpu.General.Lattice.n

/-- `choose n k` is the number of `k`-element subsets in an `n`-element set. Also known as binomial
coefficients. For the fact that this is the number of `k`-element-subsets of an `n`-element
set, see `Finset.card_powersetCard`. -/
theorem triangular_eq_nat_choose (n : Nat) : triangular n = (n + 1).choose 2 := by
  induction n with
  | zero => rfl
  | succ n ih => rw [triangular, ih, Nat.choose_succ_succ (n + 1) 1, Nat.choose_one_right]
