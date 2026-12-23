import Qpu.General.Textbook.textbook_dashboard_algorithm_combinations
import Qpu.Physics.Laureate.space

/-- textbook_dashboard_algorithm_combinations reflected by its shape (examples: match-pattern-dashboard) -/
@[reflection] theorem textbook_dashboard_algorithm_combinations_reflected {Facet : Type} [Fintype Facet] [DecidableEq Facet] (space : Facet → Type) [∀ f, Fintype (space f)] : (∏ f, Fintype.card (space f)) = (Fintype.card (∀ f, space f)) := Eq.symm (textbook_dashboard_algorithm_combinations space)
