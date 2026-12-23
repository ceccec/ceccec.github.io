import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_clay_conditions

/-- textbook_clay_conditions reflected by its shape (examples: compete-rules) -/
@[reflection] theorem textbook_clay_conditions_reflected {α : Type*} [SemilatticeInf α] [OrderTop α] (a b c : α) : ¬ (a = ⊤ ∧ b = ⊤ ∧ c = ⊤) → ¬ ((a ⊓ b ⊓ c = ⊤)) := fun hc hh => hc ((textbook_clay_conditions a b c) hh)
