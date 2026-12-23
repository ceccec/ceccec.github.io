
/-- the converse of textbook_witness_states, proved. From Mathlib's `add_zero`, `add_eq_zero` and `Unique.instSubsingleton` (examples: match-witness-p-np, match-witness-planck, match-witness-planck-value, match-witness-negation, match-witness-willow, match-witness-willow-wrong, match-search-witnessed, chat-witness-planck, chat-witness-computed, match-witness-loose) -/
@[reflection] theorem textbook_witness_states_converse (present missing contradicted witnesses : Nat) : (present = witnesses ∧ contradicted = 0 ∧ missing = 0) → (present + missing + contradicted = witnesses) ∧ (missing + contradicted = 0) :=
  fun hc => ⟨by rw [hc.2.1, hc.2.2, add_zero, add_zero]; exact hc.1, add_eq_zero.mpr ⟨hc.2.2, hc.2.1⟩⟩
