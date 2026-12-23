import Qpu.General.Textbook.textbook_hue_shift
import Qpu.Processing.QuantumGate.g

/-- textbook_hue_shift reflected by its shape (examples: css-program-shift, textbook-rewrite) -/
@[reflection] theorem textbook_hue_shift_reflected (h g s : Nat) (σ : Nat) : σ - (h - g) = σ - (h + s - (g + s)) := congrArg (σ - ·) (Eq.symm (textbook_hue_shift h g s))
