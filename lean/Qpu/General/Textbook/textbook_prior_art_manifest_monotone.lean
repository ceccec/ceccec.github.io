
/-- Prior Art DOI manifest monotonicity: enriching a base DOI precedence set with verified Zenodo records never shrinks its coverage (`Finset.card_le_card`, `Finset.subset_union_left`). -/
theorem textbook_prior_art_manifest_monotone {α : Type*} [DecidableEq α] (base extra : Finset α) :
    base.card ≤ (base ∪ extra).card :=
  Finset.card_le_card Finset.subset_union_left
