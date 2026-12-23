import Qpu.General.Textbook.textbook_ftqc_t_counts

/-- textbook_ftqc_t_counts reflected by its shape, equality (examples: ftqc-all) -/
@[reflection] theorem textbook_ftqc_t_counts_reflected (σ : Nat) : σ - (68) = σ - (2 * 3 + 1 * 7 + 1 * 1 + 7 * 3 + 12 * 1 + 3 * 7) := congrArg (σ - ·) (Eq.symm (textbook_ftqc_t_counts))
