import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.Processing.Stabilizer.paulis

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem paulis_eq_two_pow (nn : Nat) : paulis nn = 2 ^ (2 * nn + 2) := mint_eq_two_pow (2 * nn + 2)
