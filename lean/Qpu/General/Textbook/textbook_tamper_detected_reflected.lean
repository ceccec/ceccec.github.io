import Qpu.General.Textbook.textbook_tamper_detected

/-- textbook_tamper_detected reflected by its shape, conjunction (examples: seal-tamper-authentic) -/
@[reflection] theorem textbook_tamper_detected_reflected (σ : Nat) (hσ0 : (2 ^ 128) ≤ σ) : (σ - (128) = σ - (256 / 2)) ∧ (σ - (2 ^ 128) < σ - (10 ^ 38)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_tamper_detected).1), Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_tamper_detected).2 hσ0) (textbook_tamper_detected).2⟩
