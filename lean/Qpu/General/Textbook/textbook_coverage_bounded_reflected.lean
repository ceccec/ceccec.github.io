import Qpu.General.Textbook.textbook_coverage_bounded

/-- textbook_coverage_bounded reflected by its shape (examples: extend-coverage) -/
@[reflection] theorem textbook_coverage_bounded_reflected (doors total : Nat) (h : doors ≤ total) (σ : Nat) : σ - (100) ≤ σ - (doors * 100 / total) := Nat.sub_le_sub_left (textbook_coverage_bounded doors total h) σ
