import Qpu.Processing.Surfacecode.surfacePhysical

/-- `a + b` computes the sum of `a` and `b`.
The meaning of this notation is type-dependent. 

Conventions for notations in identifiers:

 * The recommended spelling of `+` in identifiers is `add`.-/
theorem surfacePhysical_eq_add (d : Nat) : surfacePhysical d = 2 * d ^ 2 - 2 * d + 1 := rfl
