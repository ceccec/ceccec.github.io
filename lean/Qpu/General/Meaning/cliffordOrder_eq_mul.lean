import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.General.Meaning.symplectic_eq_mul
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Clifford.cliffordOrder

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem cliffordOrder_eq_mul (nn : Nat) : cliffordOrder nn = 2 ^ (2 * nn) * (2 ^ (nn * nn) * ∏ i ∈ Finset.range nn, (2 ^ (2 * (i + 1)) - 1)) := by
  unfold cliffordOrder
  rw [mint_eq_two_pow, symplectic_eq_mul]
