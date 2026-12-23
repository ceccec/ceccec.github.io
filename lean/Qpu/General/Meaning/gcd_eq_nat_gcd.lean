import Qpu.General.Meaning.gcdAux_eq_nat_gcd
import Qpu.General.Sha3.b

namespace Qpu

/-- Computes the greatest common divisor of two natural numbers. The GCD of two natural numbers is the
largest natural number that evenly divides both.

In particular, the GCD of a number and `0` is the number itself.

This reference implementation via the Euclidean algorithm is overridden in both the kernel and the
compiler to efficiently evaluate using arbitrary-precision arithmetic. The definition provided here
is the logical model.

Examples:
* `Nat.gcd 10 15 = 5`
* `Nat.gcd 0 5 = 5`
* `Nat.gcd 7 0 = 7`
-/
theorem Qpu.gcd_eq_nat_gcd (a b : Nat) : _root_.gcd a b = Nat.gcd a b :=
  gcdAux_eq_nat_gcd (a + b) a b (Nat.le_add_left b a)

end Qpu
