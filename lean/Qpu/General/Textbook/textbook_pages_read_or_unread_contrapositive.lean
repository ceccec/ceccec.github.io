import Qpu.General.Textbook.textbook_pages_read_or_unread

/-- the contrapositive of textbook_pages_read_or_unread (examples: discover-pages-request, discover-pages-read, discover-pages-quotes) -/
@[reflection] theorem textbook_pages_read_or_unread_contrapositive (read unread asked : Nat) : ¬ (read ≤ asked ∧ unread ≤ asked) → ¬ ((read + unread = asked)) := fun hc hh => hc (textbook_pages_read_or_unread read unread asked hh)
