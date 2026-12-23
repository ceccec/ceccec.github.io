import Qpu.Processing.Annealing.chimera

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem chimera_eq_mul (m : Nat) : chimera m = 8 * m ^ 2 := rfl
