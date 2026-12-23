import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

/-- `choose n k` is the number of `k`-element subsets in an `n`-element set. Also known as binomial
coefficients. For the fact that this is the number of `k`-element-subsets of an `n`-element
set, see `Finset.card_powersetCard`. -/
theorem choose_eq_nat_choose (n k : Nat) : choose n k = n.choose k := by
  induction n generalizing k with
  | zero => cases k <;> rfl
  | succ n ih =>
    cases k with
    | zero => rfl
    | succ k => rw [choose, ih, ih, Nat.choose_succ_succ, Nat.add_comm]
