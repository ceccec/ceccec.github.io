import Qpu.General.Textbook.textbook_abilities_merge

/-- textbook_abilities_merge reflected by its shape -/
@[reflection] theorem textbook_abilities_merge_reflected {α : Type*} [BooleanAlgebra α] (can cannot : α) : ¬ (can = ⊤ ∧ cannot = ⊥) → ¬ ((can ⊓ cannotᶜ = ⊤)) := fun hc hh => hc ((textbook_abilities_merge can cannot) hh)
