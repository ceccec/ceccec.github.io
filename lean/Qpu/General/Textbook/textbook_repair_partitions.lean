
/-- the advisories less the unfixable are the fixable ones, which the public MCP repairs by an override. From Mathlib's `Finset.card_sdiff_of_subset` (examples: audit-repair) -/
theorem textbook_repair_partitions {Advisory : Type} [DecidableEq Advisory] (advisories unfixable : Finset Advisory) (h : unfixable ⊆ advisories) :
  (advisories \ unfixable).card = advisories.card - unfixable.card := Finset.card_sdiff_of_subset h
