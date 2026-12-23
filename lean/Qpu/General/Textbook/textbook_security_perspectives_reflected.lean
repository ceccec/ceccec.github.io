import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_security_perspectives

/-- textbook_security_perspectives reflected by its shape (examples: audit-security) -/
@[reflection] theorem textbook_security_perspectives_reflected (c d : Nat) (σ : Nat) : σ - (d + c) = σ - (c + d) := congrArg (σ - ·) (Eq.symm (textbook_security_perspectives c d))
