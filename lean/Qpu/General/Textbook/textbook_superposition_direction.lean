import Qpu.General.Lattice.n

/-- a working algorithm knows its next superposition, so the pair (referrer, next) plots the direction: in a group of addresses (a UUID's 32 nibbles in ℤ/16) the direction next − referrer is the one step that carries the referrer to the next superposition, the step back is its negation, the steps of a trace add up to the step from its first referrer to its last state, and a state that returns to its referrer has no direction (from nibble 3 to nibble 5 is +2, and back is −2 = 14). From Mathlib's `add_sub_cancel`, `neg_sub`, `sub_add_sub_cancel'` and `sub_self` (examples: algorithm-superposition-direction, circuit-superposition-direction, echo-superposition-direction, verify-witness-direction) -/
theorem textbook_superposition_direction {G : Type} [AddCommGroup G] (r n m : G) :
    r + (n - r) = n ∧ r - n = -(n - r) ∧ (n - r) + (m - n) = m - r ∧ r - r = 0 :=
  ⟨add_sub_cancel r n, (neg_sub n r).symm, sub_add_sub_cancel' n r m, sub_self r⟩
