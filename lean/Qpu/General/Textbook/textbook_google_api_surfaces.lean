
/-- one gate per API: a one-to-one correspondence between two finite collections makes them equally many (three Google APIs, three gates). From Mathlib's `Fintype.card_congr` -/
theorem textbook_google_api_surfaces {α β : Type*} [Fintype α] [Fintype β] (e : α ≃ β) :
    Fintype.card α = Fintype.card β :=
  Fintype.card_congr e
