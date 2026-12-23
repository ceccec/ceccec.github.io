
/-- the RFC 9562 layouts split into the versioned and the rest (nil and max): a predicate splits a finite set into those that satisfy it and those that do not (7 + 2 = 9). From Mathlib's `Finset.card_filter_add_card_filter_not` (examples: algorithm-factor-test-integer) -/
theorem textbook_uuid_schemas {α : Type*} (layouts : Finset α) (versioned : α → Prop) [DecidablePred versioned] : (layouts.filter versioned).card + (layouts.filter (fun x => ¬ versioned x)).card = layouts.card :=
  Finset.card_filter_add_card_filter_not versioned
