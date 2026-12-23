import Qpu.Processing.Annealing.pegasus

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem pegasus_eq_mul (m : Nat) : pegasus m = 24 * m * (m - 1) := rfl
