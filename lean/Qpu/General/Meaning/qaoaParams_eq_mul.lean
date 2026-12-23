import Qpu.Application.Qaoa.qaoaParams

/-- `a * b` computes the product of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `*` in identifiers is `mul`.-/
theorem qaoaParams_eq_mul (p : Nat) : qaoaParams p = 2 * p := rfl
