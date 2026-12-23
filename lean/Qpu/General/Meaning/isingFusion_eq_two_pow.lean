import Qpu.General.Lattice.seed
import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.Processing.Anyon.isingFusion

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem isingFusion_eq_two_pow (m : Nat) : isingFusion m = 2 ^ (m - 1) := mint_eq_two_pow (m - seed)
