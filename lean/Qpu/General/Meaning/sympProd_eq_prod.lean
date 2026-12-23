import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Clifford.sympProd
import Qpu.Processing.Clifford.sympProd_step

/-- `∏ x ∈ s, f x` is the product of `f x` as `x` ranges over the elements of the finite set `s`.

When the index type is a `Fintype`, the notation `∏ x, f x`, is a shorthand for
`∏ x ∈ Finset.univ, f x`. -/
theorem sympProd_eq_prod (j : Nat) : sympProd j = ∏ i ∈ Finset.range j, (2 ^ (2 * (i + 1)) - 1) := by
  induction j with
  | zero => rfl
  | succ j ih => rw [sympProd_step, ih, mint_eq_two_pow, Finset.prod_range_succ, Nat.mul_comm]
