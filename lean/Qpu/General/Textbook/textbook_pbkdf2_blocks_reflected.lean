import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_pbkdf2_blocks

/-- textbook_pbkdf2_blocks reflected by its shape (examples: seal-pbkdf2) -/
@[reflection] theorem textbook_pbkdf2_blocks_reflected (len h c : Nat) (hh : 0 < h) : (len ≤ h * c) ↔ ((len + h - 1) / h ≤ c) := Iff.symm (textbook_pbkdf2_blocks len h c hh)
