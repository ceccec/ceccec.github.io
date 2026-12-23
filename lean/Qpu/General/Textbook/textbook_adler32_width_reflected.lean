import Qpu.General.Textbook.textbook_adler32_width

/-- textbook_adler32_width reflected by its shape (examples: none yet) -/
@[reflection] theorem textbook_adler32_width_reflected (checksum : ℕ) : (checksum < 16 ^ 8) ↔ ((Nat.digits 16 checksum).length ≤ 8) := Iff.symm (textbook_adler32_width checksum)
