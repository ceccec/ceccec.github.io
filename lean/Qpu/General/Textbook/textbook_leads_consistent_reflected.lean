import Qpu.General.Textbook.textbook_leads_consistent

/-- textbook_leads_consistent reflected by its shape (examples: leads-consistent, leads-consistent-control) -/
@[reflection] theorem textbook_leads_consistent_reflected {α : Type*} [DecidableEq α] (s : Finset α) (p : α → Prop) [DecidablePred p] : (s.card - (s.filter p).card) = ((s.filter fun a => ¬ p a).card) := Eq.symm (textbook_leads_consistent s p)
