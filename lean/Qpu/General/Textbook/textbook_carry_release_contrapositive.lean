import Qpu.General.Textbook.textbook_carry_release

/-- the contrapositive of textbook_carry_release (examples: repository-workflow) -/
@[reflection] theorem textbook_carry_release_contrapositive (version carried : Nat) : ¬ (version + 1 + carried = version + 1) → ¬ ((carried = 0)) := fun hc hh => hc (textbook_carry_release version carried hh)
