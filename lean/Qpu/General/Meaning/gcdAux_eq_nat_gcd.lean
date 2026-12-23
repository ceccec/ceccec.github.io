import Qpu.Application.Shor.gcdAux
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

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
theorem gcdAux_eq_nat_gcd (fuel a b : Nat) (h : b ≤ fuel) : gcdAux fuel a b = Nat.gcd a b := by
  induction fuel generalizing a b with
  | zero =>
    have hb : b = 0 := by omega
    subst hb
    simp [gcdAux]
  | succ fuel ih =>
    by_cases hb : b = 0
    · subst hb
      simp [gcdAux]
    · have hlt : a % b < b := Nat.mod_lt a (Nat.pos_of_ne_zero hb)
      rw [gcdAux, if_neg hb, ih b (a % b) (by omega), Nat.gcd_comm a b, Nat.gcd_rec b a, Nat.gcd_comm]
