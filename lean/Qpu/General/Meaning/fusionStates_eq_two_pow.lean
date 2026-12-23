import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.Processing.Fusion.fusionStates

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem fusionStates_eq_two_pow (nn : Nat) : fusionStates nn = 2 ^ nn := mint_eq_two_pow nn
