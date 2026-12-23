import Qpu.General.Textbook.textbook_textbook_categories

/-- the contrapositive of textbook_textbook_categories (examples: textbook-categories) -/
@[reflection] theorem textbook_textbook_categories_contrapositive (examples toolboxes t e : Nat) : ¬ (toolboxes ≤ examples) → ¬ ((toolboxes ≤ t) ∧ (t ≤ e) ∧ (e ≤ examples)) := fun hc hh => hc (textbook_textbook_categories examples toolboxes t e hh.1 hh.2.1 hh.2.2)
