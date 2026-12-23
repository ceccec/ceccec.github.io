import Qpu.General.Textbook.textbook_translate_phrases

/-- textbook_translate_phrases reflected by its shape (examples: translate-bg) -/
@[reflection] theorem textbook_translate_phrases_reflected (Translated Kept Untranslated : Type) [Fintype Translated] [Fintype Kept] [Fintype Untranslated] : (Fintype.card Translated + (Fintype.card Kept + Fintype.card Untranslated)) = (Fintype.card (Translated ⊕ Kept ⊕ Untranslated)) := Eq.symm (textbook_translate_phrases Translated Kept Untranslated)
