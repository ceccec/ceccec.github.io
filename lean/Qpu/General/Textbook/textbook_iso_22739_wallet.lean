import Qpu.General.Vocabulary.Term

/-- a term new to a vocabulary adds one to its count (ISO 22739:2024 3.100 wallet beyond the 99 terms 3.1–3.99: 99 + 1 = 100). From Mathlib's `Finset.card_insert_of_notMem` (examples: verify-iso-22739-terms-read) -/
theorem textbook_iso_22739_wallet {Term : Type} [DecidableEq Term] (terms : Finset Term) (wallet : Term) (h : wallet ∉ terms) :
  (insert wallet terms).card = terms.card + 1 := Finset.card_insert_of_notMem h
