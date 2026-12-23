import Qpu.General.MlDsa.omega

/-- with a real majority, more than half of the copies agreeing, the copies that disagree are fewer than the agreeing ones: A ⊆ s and |s| < 2|A| give |s \ A| < |A|. From Mathlib's `Finset.card_sdiff_of_subset` (examples: e2e-corrected-by-majority) -/
theorem textbook_correction_by_majority {α : Type*} [DecidableEq α] (s A : Finset α) (hA : A ⊆ s)
    (h : s.card < 2 * A.card) : (s \ A).card < A.card := by
  rw [Finset.card_sdiff_of_subset hA]; omega
