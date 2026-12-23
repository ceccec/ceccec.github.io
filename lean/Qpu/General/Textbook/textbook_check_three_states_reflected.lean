import Qpu.General.Textbook.textbook_check_three_states

/-- textbook_check_three_states reflected by its shape (examples: verify-neighbours-asserted, verify-neighbours-witnessed, verify-neighbours-contradicted, seal-artifacts-digest-alone) -/
@[reflection] theorem textbook_check_three_states_reflected (passed contradicted missing total : Nat) (h : passed + contradicted + missing = total) (σ : Nat) : (σ - (passed + contradicted) = σ - (total - missing)) ∧ (σ - (total - missing) ≤ σ - (passed)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_check_three_states passed contradicted missing total h).1), Nat.sub_le_sub_left (textbook_check_three_states passed contradicted missing total h).2 σ⟩
