
/-- when every example is linked to a theorem (the linked at least the examples), the examples left without one are none. From Mathlib's `tsub_eq_zero_of_le`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `Eq.ge` (examples: textbook-axioms) -/
theorem textbook_axioms_linked (examples linked : Nat) (h : linked = examples) : examples - linked = 0 :=
  tsub_eq_zero_of_le h.ge
