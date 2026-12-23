import Qpu.General.Textbook.textbook_audit_all_pass

/-- textbook_audit_all_pass reflected by its shape (examples: audit-self) -/
@[reflection] theorem textbook_audit_all_pass_reflected (passed failed total : ℕ) (h : passed + failed = total) (h0 : failed = 0) : (total) = (passed) := Eq.symm (textbook_audit_all_pass passed failed total h h0)
