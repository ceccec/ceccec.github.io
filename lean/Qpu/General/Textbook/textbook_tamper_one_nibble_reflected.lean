import Qpu.General.Textbook.textbook_tamper_one_nibble

/-- textbook_tamper_one_nibble reflected by its shape, conjunction (examples: verify-tampered) -/
@[reflection] theorem textbook_tamper_one_nibble_reflected (σ : Nat) : (σ - (1) = σ - (11 - 10)) ∧ ((6) ≠ (2)) ∧ (σ - (4) = σ - (1 + 3)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_tamper_one_nibble).1), Ne.symm (textbook_tamper_one_nibble).2.1, congrArg (σ - ·) (Eq.symm (textbook_tamper_one_nibble).2.2)⟩
