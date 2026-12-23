
/-- the calls answered and the calls refused partition the calls, so the calls less the refused are the answered ones. From Mathlib's `Finset.card_sdiff_of_subset` (examples: google-measured) -/
theorem textbook_google_measured {Call : Type} [DecidableEq Call] (calls refused : Finset Call) (h : refused ⊆ calls) :
  (calls \ refused).card = calls.card - refused.card := Finset.card_sdiff_of_subset h
