import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_catalogue_offers

/-- textbook_catalogue_offers reflected by its shape (examples: jsonld-catalogue) -/
@[reflection] theorem textbook_catalogue_offers_reflected {Kind : Type} [Fintype Kind] (Offer : Kind → Type) [∀ k, Fintype (Offer k)] : (∑ k, Fintype.card (Offer k)) = (Fintype.card (Σ k, Offer k)) := Eq.symm (textbook_catalogue_offers Offer)
