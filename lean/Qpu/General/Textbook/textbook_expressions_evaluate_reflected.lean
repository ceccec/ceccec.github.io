import Qpu.General.Textbook.textbook_expressions_evaluate
import Qpu.Information.Qubit.held

/-- textbook_expressions_evaluate reflected by its shape (examples: textbook-expressions, textbook-prose) -/
@[reflection] theorem textbook_expressions_evaluate_reflected (closed held : ℕ) (h : held = closed) : (0) = (closed - held) := Eq.symm (textbook_expressions_evaluate closed held h)
