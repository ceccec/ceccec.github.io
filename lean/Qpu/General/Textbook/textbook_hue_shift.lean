import Qpu.Processing.QuantumGate.g

/-- shifting two steps by the same s keeps their distance: h + s − (g + s) = h − g. From Mathlib's `add_tsub_add_eq_tsub_right`, through the instances `Nat.instOrderedSub`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd` and `contravariant_lt_of_covariant_le` (examples: css-program-shift, textbook-rewrite) -/
theorem textbook_hue_shift (h g s : Nat) : h + s - (g + s) = h - g := add_tsub_add_eq_tsub_right h s g
