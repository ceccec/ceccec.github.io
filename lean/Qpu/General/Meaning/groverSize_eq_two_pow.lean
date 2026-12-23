import Qpu.Application.Grover.groverSize
import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.General.MlDsa.k

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem groverSize_eq_two_pow (k : Nat) : groverSize k = 2 ^ (2 * k) := mint_eq_two_pow (2 * k)
