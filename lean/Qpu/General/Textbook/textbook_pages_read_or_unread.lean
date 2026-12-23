
/-- every page asked is read or named unread: when the two number the pages asked, neither is more than the pages asked. From Core/Std `Nat.le_add_right` and `Nat.le_add_left` (examples: discover-pages-request, discover-pages-read, discover-pages-quotes) -/
theorem textbook_pages_read_or_unread (read unread asked : Nat) (h : read + unread = asked) :
    read ≤ asked ∧ unread ≤ asked := by
  rw [← h]
  exact ⟨Nat.le_add_right read unread, Nat.le_add_left unread read⟩
