import Qpu.General.Textbook.textbook_runnable_leads

/-- textbook_runnable_leads reflected by its shape (examples: leads-runnable) -/
@[reflection] theorem textbook_runnable_leads_reflected {α : Type*} [SemilatticeInf α] [OrderTop α] (unserved door : α) : ¬ (unserved = ⊤ ∧ door = ⊤) → ¬ ((unserved ⊓ door = ⊤)) := fun hc hh => hc ((textbook_runnable_leads unserved door) hh)
