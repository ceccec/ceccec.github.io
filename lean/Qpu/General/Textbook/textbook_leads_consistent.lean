
/-- the leads standing are the leads less those that break a rule: |{a ∈ s | ¬p a}| = |s| − |{a ∈ s | p a}|, so with no violation every lead stands (of 5 leads, 3 breaking a rule leave 2). From Mathlib's `Finset.filter_not`, `Finset.card_sdiff_of_subset` and `Finset.filter_subset` (examples: leads-consistent, leads-consistent-control) -/
theorem textbook_leads_consistent {α : Type*} [DecidableEq α] (s : Finset α) (p : α → Prop) [DecidablePred p] :
    (s.filter fun a => ¬ p a).card = s.card - (s.filter p).card := by
  rw [Finset.filter_not, Finset.card_sdiff_of_subset (Finset.filter_subset p s)]
