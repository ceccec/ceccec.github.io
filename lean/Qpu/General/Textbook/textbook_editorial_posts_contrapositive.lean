import Qpu.General.Textbook.textbook_editorial_posts

/-- the contrapositive of textbook_editorial_posts (examples: match-editorial) -/
@[reflection] theorem textbook_editorial_posts_contrapositive (posts backlog items : Nat) : ¬ (items - backlog = posts) → ¬ ((posts + backlog = items)) := fun hc hh => hc (textbook_editorial_posts posts backlog items hh)
