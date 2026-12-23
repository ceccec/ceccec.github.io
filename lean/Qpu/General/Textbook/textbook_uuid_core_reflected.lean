import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_uuid_core

/-- textbook_uuid_core reflected by its shape (examples: fold-hex, match-pattern-uuid, imagine-all, fold-speak-thousand, chat-thousand) -/
@[reflection] theorem textbook_uuid_core_reflected (a b c d : ℕ) : (a + b + c + d) = (Fintype.card (Fin a ⊕ Fin b ⊕ Fin c ⊕ Fin d)) := Eq.symm (textbook_uuid_core a b c d)
