
/-- two textbook theorems cross exactly when their clay cases meet, and the meeting is symmetric: the cases A shares with B are the cases B shares with A, s ∩ t = t ∩ s. From Mathlib's `Finset.inter_comm` (examples: textbook-cross) -/
theorem textbook_cross_symmetric {α : Type*} [DecidableEq α] (s t : Finset α) : s ∩ t = t ∩ s := Finset.inter_comm s t
