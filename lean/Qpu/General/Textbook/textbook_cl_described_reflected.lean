import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_cl_described

/-- textbook_cl_described reflected by its shape (examples: repository-cl-described, repository-cl-one-sentence) -/
@[reflection] theorem textbook_cl_described_reflected (a b c d : Bool) : ((a = true ∧ b = true ∧ c = true ∧ d = true)) ↔ ((a && b && c && d) = true) := Iff.symm (textbook_cl_described a b c d)
