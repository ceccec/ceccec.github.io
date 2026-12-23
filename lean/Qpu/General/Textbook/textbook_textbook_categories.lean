
/-- toolboxes at most t, t at most e and examples at least e put the toolboxes at most the examples (12 ≤ 49). From Mathlib's `le_trans` (examples: textbook-categories) -/
theorem textbook_textbook_categories (examples toolboxes t e : Nat) (h3 : toolboxes ≤ t) (ht : t ≤ e) (h1 : e ≤ examples) : toolboxes ≤ examples := le_trans (le_trans h3 ht) h1
