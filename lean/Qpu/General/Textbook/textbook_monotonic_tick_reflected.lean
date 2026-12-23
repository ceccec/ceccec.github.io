import Qpu.General.Textbook.textbook_monotonic_tick

/-- textbook_monotonic_tick reflected by its shape (examples: metrics-served-calls) -/
@[reflection] theorem textbook_monotonic_tick_reflected (started ended : Nat) (h : started ≤ ended) (σ : Nat) : σ - (ended) = σ - (ended - started + started) := congrArg (σ - ·) (Eq.symm (textbook_monotonic_tick started ended h))
