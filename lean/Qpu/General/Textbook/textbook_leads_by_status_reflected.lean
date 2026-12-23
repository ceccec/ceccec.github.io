import Qpu.General.Textbook.textbook_leads_by_status

/-- textbook_leads_by_status reflected by its shape (examples: leads-all) -/
@[reflection] theorem textbook_leads_by_status_reflected {Lead : Type} [DecidableEq Lead] (leads opened : Finset Lead) (h : opened ⊆ leads) : (leads.card - opened.card) = ((leads \ opened).card) := Eq.symm (textbook_leads_by_status leads opened h)
