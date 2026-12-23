import Qpu.General.Koblitz.powMod
import Qpu.General.Meaning.powModAux_eq

/-- `a % b` computes the remainder upon dividing `a` by `b`.
The meaning of this notation is type-dependent.
* For `Nat` and `Int` it satisfies `a % b + b * (a / b) = a`,
  and `a % 0` is defined to be `a`. 

Conventions for notations in identifiers:

 * The recommended spelling of `%` in identifiers is `mod`.-/
theorem powMod_eq_pow_mod (a e m : Nat) : powMod a e m = a ^ e % m := by
  rw [powMod, powModAux_eq, Nat.one_mul]
