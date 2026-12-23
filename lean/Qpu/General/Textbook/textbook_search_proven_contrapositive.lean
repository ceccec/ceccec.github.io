import Qpu.General.Textbook.textbook_search_proven

/-- the contrapositive of textbook_search_proven (examples: match-search, textbook-search-programs) -/
@[reflection] theorem textbook_search_proven_contrapositive (proven unproven total : Nat) : ¬ (total - unproven = proven) → ¬ ((proven + unproven = total)) := fun hc hh => hc (textbook_search_proven proven unproven total hh)
