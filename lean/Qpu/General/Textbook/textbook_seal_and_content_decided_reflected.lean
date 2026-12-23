import Qpu.General.Textbook.textbook_seal_and_content_decided

/-- textbook_seal_and_content_decided reflected by its shape (examples: verify-seal-and-content) -/
@[reflection] theorem textbook_seal_and_content_decided_reflected (m x : ℕ) (h : x ≤ m) : (m) = (x + (m - x)) := Eq.symm (textbook_seal_and_content_decided m x h)
