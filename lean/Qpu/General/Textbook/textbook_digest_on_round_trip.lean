import Qpu.General.MlDsa.k

/-- the digests are the round trips, which are among the checked calls: so the digests are at most the checked and the calls without one are the checked less the round trips, |C \ D| = |C| − |R|. From Mathlib's `Finset.card_le_card` and `Finset.card_sdiff_of_subset` (examples: verify-call, verify-call-no-round-trip) -/
theorem textbook_digest_on_round_trip {α : Type*} [DecidableEq α] (D R C : Finset α) (h : D = R) (k : R ⊆ C) :
    D.card ≤ C.card ∧ (C \ D).card = C.card - R.card := by
  subst h; exact ⟨Finset.card_le_card k, Finset.card_sdiff_of_subset k⟩
