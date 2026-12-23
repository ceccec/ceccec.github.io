import Qpu.General.Textbook.textbook_prices_are_variants_times_currencies

/-- textbook_prices_are_variants_times_currencies reflected by its shape (examples: stripe-catalogue) -/
@[reflection] theorem textbook_prices_are_variants_times_currencies_reflected (Variant Currency : Type) [Fintype Variant] [Fintype Currency] : (Fintype.card Variant * Fintype.card Currency) = (Fintype.card (Variant × Currency)) := Eq.symm (textbook_prices_are_variants_times_currencies Variant Currency)
