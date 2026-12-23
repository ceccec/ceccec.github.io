import Qpu.General.Textbook.textbook_patent_term_twenty_years

/-- textbook_patent_term_twenty_years reflected by its shape (examples: ) -/
@[reflection] theorem textbook_patent_term_twenty_years_reflected (f term : Nat) (h : 0 < term) (σ : Nat) (hσ0 : (f + term) ≤ σ) : σ - (f + term) < σ - (f) := Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_patent_term_twenty_years f term h) hσ0) (textbook_patent_term_twenty_years f term h)
