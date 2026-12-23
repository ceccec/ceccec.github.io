import Qpu.General.Textbook.textbook_dead_removed

/-- the contrapositive of textbook_dead_removed (examples: audit-dead) -/
@[reflection] theorem textbook_dead_removed_contrapositive (fixed found : Nat) : ¬ (fixed + (found - fixed) = found) → ¬ ((fixed ≤ found)) := fun hc hh => hc (textbook_dead_removed fixed found hh)
