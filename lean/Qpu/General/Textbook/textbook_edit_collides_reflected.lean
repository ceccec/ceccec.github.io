import Qpu.General.MlKem.q
import Qpu.General.Textbook.textbook_edit_collides

/-- textbook_edit_collides reflected by its shape (examples: legal-court-collision) -/
@[reflection] theorem textbook_edit_collides_reflected {α : Type*} (p q : α) : (p ≠ q) ∨ (p = q) := Or.symm (textbook_edit_collides p q)
