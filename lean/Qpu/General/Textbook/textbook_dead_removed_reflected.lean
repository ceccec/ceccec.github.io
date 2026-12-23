import Qpu.General.Textbook.textbook_dead_removed

/-- textbook_dead_removed reflected by its shape (examples: audit-dead) -/
@[reflection] theorem textbook_dead_removed_reflected (fixed found : Nat) (h : fixed ≤ found) (σ : Nat) : σ - (found) = σ - (fixed + (found - fixed)) := congrArg (σ - ·) (Eq.symm (textbook_dead_removed fixed found h))
