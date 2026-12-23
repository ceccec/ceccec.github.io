
/-- the Software page's tools split into the implemented and the named: a predicate splits a finite set into those that satisfy it and those that do not. From Mathlib's `Finset.card_filter_add_card_filter_not` (examples: software) -/
theorem textbook_software_cirq_implemented {α : Type*} (tools : Finset α) (implemented : α → Prop) [DecidablePred implemented] : (tools.filter implemented).card + (tools.filter (fun x => ¬ implemented x)).card = tools.card :=
  Finset.card_filter_add_card_filter_not implemented
