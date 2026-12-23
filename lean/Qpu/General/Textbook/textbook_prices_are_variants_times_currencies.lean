
/-- every variant priced in every currency is one price: variants × currencies prices. From Mathlib's `Fintype.card_prod` (examples: stripe-catalogue) -/
theorem textbook_prices_are_variants_times_currencies (Variant Currency : Type) [Fintype Variant] [Fintype Currency] :
  Fintype.card (Variant × Currency) = Fintype.card Variant * Fintype.card Currency := Fintype.card_prod _ _
