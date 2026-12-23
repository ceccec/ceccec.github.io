import Qpu.General.Textbook.textbook_textbook_categories

/-- textbook_textbook_categories reflected by its shape (examples: textbook-categories) -/
@[reflection] theorem textbook_textbook_categories_reflected (examples toolboxes t e : Nat) (h3 : toolboxes ≤ t) (ht : t ≤ e) (h1 : e ≤ examples) (σ : Nat) : σ - (examples) ≤ σ - (toolboxes) := Nat.sub_le_sub_left (textbook_textbook_categories examples toolboxes t e h3 ht h1) σ
