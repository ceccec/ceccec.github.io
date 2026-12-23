
/-- the literals of the code outside the registry and those in it make all the literals: none is counted twice and none is left out. From Mathlib's `Finset.card_sdiff_add_card_inter` (examples: repository-literals) -/
theorem textbook_literal_in_registry {α : Type*} [DecidableEq α] (literals registry : Finset α) :
    (literals \ registry).card + (literals ∩ registry).card = literals.card :=
  Finset.card_sdiff_add_card_inter literals registry
