import Qpu.General.Textbook.textbook_repetition_code_tenth

/-- textbook_repetition_code_tenth reflected by its shape, conjunction (examples: qec-bit-flip-0.1) -/
@[reflection] theorem textbook_repetition_code_tenth_reflected (σ : Nat) (hσ0 : (100) ≤ σ) : (σ - (28) = σ - (3 * 10 - 2)) ∧ (σ - (100) < σ - (28)) ∧ (σ - (5) = σ - (3 + 2)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_repetition_code_tenth).1), Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_repetition_code_tenth).2.1 hσ0) (textbook_repetition_code_tenth).2.1, congrArg (σ - ·) (Eq.symm (textbook_repetition_code_tenth).2.2)⟩
