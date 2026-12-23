import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftDepth

/-- `a - b` computes the difference of `a` and `b`.
The meaning of this notation is type-dependent.
* For natural numbers, this operator saturates at 0: `a - b = 0` when `a ≤ b`. 

Conventions for notations in identifiers:

 * The recommended spelling of `-` in identifiers is `sub` (when used as a binary operator).-/
theorem qftDepth_eq_sub (q : Nat) : qftDepth q = 2 * q - 1 := rfl
