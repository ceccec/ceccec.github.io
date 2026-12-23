import Qpu.General.Textbook.textbook_monotonic_tick

/-- the contrapositive of textbook_monotonic_tick (examples: metrics-served-calls) -/
@[reflection] theorem textbook_monotonic_tick_contrapositive (started ended : Nat) : ¬ (ended - started + started = ended) → ¬ ((started ≤ ended)) := fun hc hh => hc (textbook_monotonic_tick started ended hh)
