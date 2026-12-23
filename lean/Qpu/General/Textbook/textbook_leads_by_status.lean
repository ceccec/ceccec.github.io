
/-- the leads not open are the leads less the open ones, whatever the count of the run (followed, served, partial, blocked or out of scope). From Mathlib's `Finset.card_sdiff_of_subset` (examples: leads-all) -/
theorem textbook_leads_by_status {Lead : Type} [DecidableEq Lead] (leads opened : Finset Lead) (h : opened ⊆ leads) :
  (leads \ opened).card = leads.card - opened.card := Finset.card_sdiff_of_subset h
