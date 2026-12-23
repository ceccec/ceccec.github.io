import Qpu.General.Textbook.textbook_alpine_ported

/-- textbook_alpine_ported reflected by its shape (examples: clone-alpine) -/
@[reflection] theorem textbook_alpine_ported_reflected (ported halfway gaps total : ℕ) (h : ported + halfway + gaps = total) : (halfway + gaps) = (total - ported) := Eq.symm (textbook_alpine_ported ported halfway gaps total h)
