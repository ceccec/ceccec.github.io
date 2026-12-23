import Qpu.General.Textbook.textbook_redact_before_publish

/-- textbook_redact_before_publish reflected by its shape (examples: machine-redact) -/
@[reflection] theorem textbook_redact_before_publish_reflected {α : Type*} [AddCommMonoid α] [PartialOrder α] [CanonicallyOrderedAdd α] [Sub α] [OrderedSub α] (leaks redacted : α) (h : redacted = leaks) : (0) = (leaks - redacted) := Eq.symm (textbook_redact_before_publish leaks redacted h)
