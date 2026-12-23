import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftStates

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem qftStates_eq_two_pow (q : Nat) : qftStates q = 2 ^ q := rfl
