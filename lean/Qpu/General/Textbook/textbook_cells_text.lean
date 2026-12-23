
/-- a table cell carries no link: when every link a cell holds is escaped, the links less the escaped are none. From Mathlib's `tsub_self`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: widgets-cell-text) -/
theorem textbook_cells_text (links escaped : ℕ) (h : escaped = links) : links - escaped = 0 := by
  rw [h, tsub_self]
