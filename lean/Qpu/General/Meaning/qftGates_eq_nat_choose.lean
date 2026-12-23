import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftGates

/-- `choose n k` is the number of `k`-element subsets in an `n`-element set. Also known as binomial
coefficients. For the fact that this is the number of `k`-element-subsets of an `n`-element
set, see `Finset.card_powersetCard`. -/
theorem qftGates_eq_nat_choose (q : Nat) : qftGates q = (q + 1).choose 2 := by
  rw [qftGates, Nat.choose_two_right, Nat.add_sub_cancel, Nat.mul_comm]
