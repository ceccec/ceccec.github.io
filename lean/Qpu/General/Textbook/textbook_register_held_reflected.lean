import Qpu.General.Sha3.w
import Qpu.General.Textbook.textbook_register_held

/-- textbook_register_held reflected by its shape (examples: processor-register) -/
@[reflection] theorem textbook_register_held_reflected (w : Nat) (h : 2 ≤ w) (σ : Nat) : σ - (32 * w - w - 2) = σ - (30 * w + 0 + (w - 2)) := congrArg (σ - ·) (Eq.symm (textbook_register_held w h))
