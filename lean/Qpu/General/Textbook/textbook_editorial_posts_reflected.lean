import Qpu.General.Textbook.textbook_editorial_posts

/-- textbook_editorial_posts reflected by its shape (examples: match-editorial) -/
@[reflection] theorem textbook_editorial_posts_reflected (posts backlog items : Nat) (h : posts + backlog = items) (σ : Nat) : σ - (posts) = σ - (items - backlog) := congrArg (σ - ·) (Eq.symm (textbook_editorial_posts posts backlog items h))
