import Qpu.General.Textbook.textbook_kwh_joules

/-- textbook_kwh_joules reflected by its shape, equality (examples: metrics-bill) -/
@[reflection] theorem textbook_kwh_joules_reflected (σ : Nat) : σ - (3600000) = σ - (3600 * 1000) := congrArg (σ - ·) (Eq.symm (textbook_kwh_joules))
