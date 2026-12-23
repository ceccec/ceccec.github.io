import Qpu.General.MlKem.q

/-- two edits of one document either share their base address or collide, the excluded middle: there is no third case. From Mathlib's `em` (examples: legal-court-collision) -/
theorem textbook_edit_collides {α : Type*} (p q : α) : p = q ∨ p ≠ q := em (p = q)
