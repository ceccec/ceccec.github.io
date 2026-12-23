import Qpu.General.Textbook.textbook_patent_term_twenty_years

/-- the contrapositive of textbook_patent_term_twenty_years (examples: ) -/
@[reflection] theorem textbook_patent_term_twenty_years_contrapositive (f term : Nat) : ¬ (f < f + term) → ¬ ((0 < term)) := fun hc hh => hc (textbook_patent_term_twenty_years f term hh)
