
/-- the patent APIs split into those answering in the open and those taking a key, and the two together are all of them. From Mathlib's `Finset.card_filter_add_card_filter_not` (examples: patents-plan) -/
theorem textbook_patent_apis_partition {α : Type*} (s : Finset α) (keyed : α → Prop) [DecidablePred keyed] :
    (s.filter keyed).card + (s.filter fun a => ¬ keyed a).card = s.card :=
  Finset.card_filter_add_card_filter_not keyed
