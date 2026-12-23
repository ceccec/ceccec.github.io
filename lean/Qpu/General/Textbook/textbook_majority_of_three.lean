import Qpu.General.HexbitChallenges.copies
import Qpu.General.MlDsa.omega

/-- majority decoding: any two strict majorities of the same copies share a copy, so the majority's verdict is unique (twice two exceeds three: two of three decide). From Mathlib's `Finset.inter_nonempty_of_card_lt_card_add_card` (examples: none yet) -/
theorem textbook_majority_of_three {α : Type*} [DecidableEq α] (copies A B : Finset α) (hA : A ⊆ copies) (hB : B ⊆ copies) (hA2 : copies.card < 2 * A.card) (hB2 : copies.card < 2 * B.card) : (A ∩ B).Nonempty :=
  Finset.inter_nonempty_of_card_lt_card_add_card hA hB (by omega)
