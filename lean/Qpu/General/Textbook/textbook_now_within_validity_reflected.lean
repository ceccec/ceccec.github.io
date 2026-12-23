import Qpu.General.Textbook.textbook_now_within_validity

/-- textbook_now_within_validity reflected by its shape (examples: none yet) -/
@[reflection] theorem textbook_now_within_validity_reflected (notBefore notAfter now : ℕ) : (notBefore ≤ now ∧ now ≤ notAfter) ↔ (now ∈ Set.Icc notBefore notAfter) := Iff.symm (textbook_now_within_validity notBefore notAfter now)
