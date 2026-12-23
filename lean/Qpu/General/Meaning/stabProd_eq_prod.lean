import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Stabilizer.stabProd
import Qpu.Processing.Stabilizer.stabProd_step

/-- `∏ x ∈ s, f x` is the product of `f x` as `x` ranges over the elements of the finite set `s`.

When the index type is a `Fintype`, the notation `∏ x, f x`, is a shorthand for
`∏ x ∈ Finset.univ, f x`. -/
theorem stabProd_eq_prod (k : Nat) : stabProd k = ∏ i ∈ Finset.range k, (2 ^ (i + 1) + 1) := by
  induction k with
  | zero => rfl
  | succ k ih => rw [stabProd_step, ih, mint_eq_two_pow, Finset.prod_range_succ, Nat.mul_comm]
