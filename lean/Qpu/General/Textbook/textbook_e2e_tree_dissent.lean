import Qpu.General.MlDsa.omega

/-- decodeE2e: any two strict majorities of the same voters share a voter, so the majority answer is unique, and the voters off a majority are the flips, their count the voters less the majority. From Mathlib's `Finset.inter_nonempty_of_card_lt_card_add_card` and `Finset.card_sdiff_of_subset` (examples: e2e-tree-outvoted) -/
theorem textbook_e2e_tree_dissent {α : Type*} [DecidableEq α] (voters A B : Finset α) (hA : A ⊆ voters) (hB : B ⊆ voters) (hA2 : voters.card < 2 * A.card) (hB2 : voters.card < 2 * B.card) : (A ∩ B).Nonempty ∧ (voters \ A).card = voters.card - A.card :=
  ⟨Finset.inter_nonempty_of_card_lt_card_add_card hA hB (by omega), Finset.card_sdiff_of_subset hA⟩
