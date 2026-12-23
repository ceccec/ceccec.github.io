import Qpu.General.Textbook.textbook_iso_22739_wallet
import Qpu.General.Vocabulary.Term

/-- textbook_iso_22739_wallet reflected by its shape (examples: verify-iso-22739-terms-read) -/
@[reflection] theorem textbook_iso_22739_wallet_reflected {Term : Type} [DecidableEq Term] (terms : Finset Term) (wallet : Term) (h : wallet ∉ terms) : (terms.card + 1) = ((insert wallet terms).card) := Eq.symm (textbook_iso_22739_wallet terms wallet h)
