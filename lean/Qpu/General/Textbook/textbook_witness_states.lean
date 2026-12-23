import Qpu.General.MlDsa.k

/-- the present, missing and contradicted witnesses make the witnesses, and when none is missing and none contradicted every witness is present: a sum of naturals is zero only when each term is. From Mathlib's `add_eq_zero`, `add_zero`, `Unique.instSubsingleton` (examples: match-witness-p-np, match-witness-planck, match-witness-planck-value, match-witness-negation, match-witness-willow, match-witness-willow-wrong, match-search-witnessed, chat-witness-planck, chat-witness-computed, match-witness-loose) -/
theorem textbook_witness_states (present missing contradicted witnesses : Nat) (h : present + missing + contradicted = witnesses) (k : missing + contradicted = 0) :
  present = witnesses ∧ contradicted = 0 ∧ missing = 0 := by
  obtain ⟨hm, hc⟩ := add_eq_zero.mp k
  refine ⟨?_, hc, hm⟩
  rw [← h, hm, hc, add_zero, add_zero]
