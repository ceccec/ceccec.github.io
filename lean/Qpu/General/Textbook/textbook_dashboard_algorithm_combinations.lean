import Qpu.Physics.Laureate.space

/-- a tool's combinations are the product of its enumerable facets' spaces (7 · 19 · 1 · 2 · 6 · 1 · 1 · 8 · 2 · 11 = 280896 for the algorithm tool). From Mathlib's `Fintype.card_pi` (examples: match-pattern-dashboard) -/
theorem textbook_dashboard_algorithm_combinations {Facet : Type} [Fintype Facet] [DecidableEq Facet] (space : Facet → Type) [∀ f, Fintype (space f)] :
  Fintype.card (∀ f, space f) = ∏ f, Fintype.card (space f) := Fintype.card_pi
