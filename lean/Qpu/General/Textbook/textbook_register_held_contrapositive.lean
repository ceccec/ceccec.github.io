import Qpu.General.Sha3.w
import Qpu.General.Textbook.textbook_register_held

/-- the contrapositive of textbook_register_held (examples: processor-register) -/
@[reflection] theorem textbook_register_held_contrapositive (w : Nat) : ¬ (30 * w + 0 + (w - 2) = 32 * w - w - 2) → ¬ ((2 ≤ w)) := fun hc hh => hc (textbook_register_held w hh)
