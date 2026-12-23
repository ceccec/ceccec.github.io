import Qpu.General.Textbook.textbook_simon
import Qpu.Processing.QuantumGate.H

/-- textbook_simon reflected by its shape (examples: algorithm-simon) -/
@[reflection] theorem textbook_simon_reflected {G H : Type} [AddGroup G] [AddGroup H] (φ : G →+ H) : (Nat.card G) = (Nat.card φ.ker * Nat.card φ.range) := Eq.symm (textbook_simon φ)
