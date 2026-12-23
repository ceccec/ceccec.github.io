import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.General.Meaning.stabProd_eq_prod
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Stabilizer.stabStates

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem stabStates_eq_mul (nn : Nat) : stabStates nn = 2 ^ nn * ∏ i ∈ Finset.range nn, (2 ^ (i + 1) + 1) := by
  unfold stabStates
  rw [mint_eq_two_pow, stabProd_eq_prod]
