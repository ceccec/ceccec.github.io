import Qpu.General.Textbook.textbook_pages_read_or_unread

/-- textbook_pages_read_or_unread reflected by its shape (examples: discover-pages-request, discover-pages-read, discover-pages-quotes) -/
@[reflection] theorem textbook_pages_read_or_unread_reflected (read unread asked : Nat) (h : read + unread = asked) (σ : Nat) : (σ - (asked) ≤ σ - (read)) ∧ (σ - (asked) ≤ σ - (unread)) := ⟨Nat.sub_le_sub_left (textbook_pages_read_or_unread read unread asked h).1 σ, Nat.sub_le_sub_left (textbook_pages_read_or_unread read unread asked h).2 σ⟩
