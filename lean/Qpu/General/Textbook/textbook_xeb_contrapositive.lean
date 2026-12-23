import Qpu.General.Textbook.textbook_xeb

/-- the contrapositive of textbook_xeb (examples: algorithm-xeb) -/
@[reflection] theorem textbook_xeb_contrapositive (D : Nat) : ¬ (D + 1 < 2 * D ∧ D < D + 1) → ¬ ((1 < D)) := fun hc hh => hc (textbook_xeb D hh)
