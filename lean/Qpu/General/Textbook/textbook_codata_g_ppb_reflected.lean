import Qpu.General.Textbook.textbook_codata_g_ppb

/-- textbook_codata_g_ppb reflected by its shape, equality (examples: seal-constants) -/
@[reflection] theorem textbook_codata_g_ppb_reflected (σ : Nat) : σ - (22474) = σ - (15 * 1000000000 / 667430) := congrArg (σ - ·) (Eq.symm (textbook_codata_g_ppb))
