
/-- words translated, kept and untranslated number the sum of the three (5 + 1 + 0 = 6 distinct words). From Mathlib's `Fintype.card_sum` (examples: translate-bg) -/
theorem textbook_translate_phrases (Translated Kept Untranslated : Type) [Fintype Translated] [Fintype Kept] [Fintype Untranslated] :
  Fintype.card (Translated ⊕ Kept ⊕ Untranslated) = Fintype.card Translated + (Fintype.card Kept + Fintype.card Untranslated) := by
  rw [Fintype.card_sum, Fintype.card_sum]
