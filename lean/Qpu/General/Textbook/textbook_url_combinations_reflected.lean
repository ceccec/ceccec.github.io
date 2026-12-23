import Qpu.General.Textbook.textbook_url_combinations

/-- textbook_url_combinations reflected by its shape (examples: match-url-fallback) -/
@[reflection] theorem textbook_url_combinations_reflected {α : Type*} [DecidableEq α] (s : Finset α) : (2 ^ s.card - 1) = ((s.powerset.erase ∅).card) := Eq.symm (textbook_url_combinations s)
