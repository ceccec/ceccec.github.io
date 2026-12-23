import Qpu.General.Textbook.textbook_coverage_bounded

/-- the contrapositive of textbook_coverage_bounded (examples: extend-coverage) -/
@[reflection] theorem textbook_coverage_bounded_contrapositive (doors total : Nat) : ¬ (doors * 100 / total ≤ 100) → ¬ ((doors ≤ total)) := fun hc hh => hc (textbook_coverage_bounded doors total hh)
