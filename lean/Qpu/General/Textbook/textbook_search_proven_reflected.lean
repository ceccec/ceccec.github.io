import Qpu.General.Textbook.textbook_search_proven

/-- textbook_search_proven reflected by its shape (examples: match-search, textbook-search-programs) -/
@[reflection] theorem textbook_search_proven_reflected (proven unproven total : Nat) (h : proven + unproven = total) (σ : Nat) : σ - (proven) = σ - (total - unproven) := congrArg (σ - ·) (Eq.symm (textbook_search_proven proven unproven total h))
