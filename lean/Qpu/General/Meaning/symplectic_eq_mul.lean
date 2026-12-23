import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.General.Meaning.sympProd_eq_prod
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Clifford.symplectic

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem symplectic_eq_mul (nn : Nat) : symplectic nn = 2 ^ (nn * nn) * ∏ i ∈ Finset.range nn, (2 ^ (2 * (i + 1)) - 1) := by
  unfold symplectic
  rw [mint_eq_two_pow, sympProd_eq_prod]
