import Qpu.General.Textbook.textbook_axioms_linked

/-- the contrapositive of textbook_axioms_linked (examples: textbook-axioms) -/
@[reflection] theorem textbook_axioms_linked_contrapositive (examples linked : Nat) : ¬ (examples - linked = 0) → ¬ ((linked = examples)) := fun hc hh => hc (textbook_axioms_linked examples linked hh)
