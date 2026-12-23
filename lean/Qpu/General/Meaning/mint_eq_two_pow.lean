import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega

/-- `a ^ b` computes `a` to the power of `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `^` in identifiers is `pow`.-/
theorem mint_eq_two_pow (k : Nat) : mint k = 2 ^ k := by
  induction k with
  | zero => rfl
  | succ k ih => rw [mintOf_succ, ih, pow_succ]; omega
