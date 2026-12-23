import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_codes_locales

/-- textbook_codes_locales reflected by its shape (examples: codes-plan) -/
@[reflection] theorem textbook_codes_locales_reflected (n : Nat) : (n + 1) = (Fintype.card (Option (Fin n))) := Eq.symm (textbook_codes_locales n)
