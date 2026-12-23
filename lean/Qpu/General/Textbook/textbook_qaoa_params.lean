
/-- a QAOA circuit has a parameters a layer, its angles: one more layer is a more parameters, a(p + 1) = ap + a (two angles: 7 layers have 14). From Mathlib's `mul_add_one` and `Distrib.leftDistribClass` (examples: clay-relation-14) -/
theorem textbook_qaoa_params (p : Nat) : 2 * (p + 1) = 2 * p + 2 := mul_add_one 2 p
