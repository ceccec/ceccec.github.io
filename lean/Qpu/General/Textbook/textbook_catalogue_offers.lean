import Qpu.General.MlDsa.k

/-- offers partitioned by kind number the sum over the kinds of each kind's offers. From Mathlib's `Fintype.card_sigma` (examples: jsonld-catalogue) -/
theorem textbook_catalogue_offers {Kind : Type} [Fintype Kind] (Offer : Kind → Type) [∀ k, Fintype (Offer k)] :
  Fintype.card (Σ k, Offer k) = ∑ k, Fintype.card (Offer k) := Fintype.card_sigma
