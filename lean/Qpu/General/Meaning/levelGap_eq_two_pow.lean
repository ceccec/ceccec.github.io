import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.General.MlDsa.k
import Qpu.Physics.EnergyGap.levelGap

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem levelGap_eq_two_pow (k : Nat) : levelGap k = 2 ^ k := mint_eq_two_pow k
