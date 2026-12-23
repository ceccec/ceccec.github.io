import Qpu.General.Textbook.textbook_beacon_period

/-- textbook_beacon_period reflected by its shape (examples: ) -/
@[reflection] theorem textbook_beacon_period_reflected (t p : Nat) (σ : Nat) : σ - (p) = σ - (t + p - t) := congrArg (σ - ·) (Eq.symm (textbook_beacon_period t p))
