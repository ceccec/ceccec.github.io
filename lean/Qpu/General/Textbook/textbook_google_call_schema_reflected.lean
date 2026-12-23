import Qpu.General.Textbook.textbook_google_call_schema

/-- textbook_google_call_schema reflected by its shape (examples: google-call-validated, google-call-endpoint, google-call-refused) -/
@[reflection] theorem textbook_google_call_schema_reflected (unknown missing broken : ℕ) : (unknown = 0 ∧ missing = 0 ∧ broken = 0) ↔ (unknown + missing + broken = 0) := Iff.symm (textbook_google_call_schema unknown missing broken)
