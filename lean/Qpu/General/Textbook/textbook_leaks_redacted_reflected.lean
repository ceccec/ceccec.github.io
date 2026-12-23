import Qpu.General.Textbook.textbook_leaks_redacted

/-- textbook_leaks_redacted reflected by its shape (examples: audit-leaks, audit-leak-allowed) -/
@[reflection] theorem textbook_leaks_redacted_reflected (found redacted : ℕ) (h : redacted = found) : (0) = (found - redacted) := Eq.symm (textbook_leaks_redacted found redacted h)
