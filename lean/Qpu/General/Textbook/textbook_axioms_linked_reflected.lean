import Qpu.General.Textbook.textbook_axioms_linked

/-- textbook_axioms_linked reflected by its shape (examples: textbook-axioms) -/
@[reflection] theorem textbook_axioms_linked_reflected (examples linked : Nat) (h : linked = examples) (σ : Nat) : σ - (0) = σ - (examples - linked) := congrArg (σ - ·) (Eq.symm (textbook_axioms_linked examples linked h))
