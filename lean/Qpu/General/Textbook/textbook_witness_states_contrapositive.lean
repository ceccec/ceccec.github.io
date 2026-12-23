import Qpu.General.Textbook.textbook_witness_states

/-- the contrapositive of textbook_witness_states (examples: match-witness-p-np, match-witness-planck, match-witness-planck-value, match-witness-negation, match-witness-willow, match-witness-willow-wrong, match-search-witnessed, chat-witness-planck, chat-witness-computed, match-witness-loose) -/
@[reflection] theorem textbook_witness_states_contrapositive (present missing contradicted witnesses : Nat) : ¬ (present = witnesses ∧ contradicted = 0 ∧ missing = 0) → ¬ ((present + missing + contradicted = witnesses) ∧ (missing + contradicted = 0)) := fun hc hh => hc (textbook_witness_states present missing contradicted witnesses hh.1 hh.2)
