import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_uuid_time_space

/-- textbook_uuid_time_space reflected by its shape (examples: fold-split) -/
@[reflection] theorem textbook_uuid_time_space_reflected (a b c d : ℕ) : (a + b + c + d) = (Fintype.card (Fin a ⊕ Fin b ⊕ Fin c ⊕ Fin d)) := Eq.symm (textbook_uuid_time_space a b c d)
