
/-- the statements claimed are those with no prior work, and the claimed and the unclaimed make all the statements (of 2 statements, the one with no prior work is claimed). From Mathlib's `Finset.card_filter_add_card_filter_not` (examples: compete-novelty) -/
theorem textbook_novelty_claimed {α : Type*} (s : Finset α) (prior : α → Nat) :
    (s.filter fun a => prior a = 0).card + (s.filter fun a => ¬ prior a = 0).card = s.card :=
  Finset.card_filter_add_card_filter_not _
