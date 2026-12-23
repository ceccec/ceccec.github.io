import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_signature_over_digest

/-- textbook_signature_over_digest reflected by its shape (examples: seal-sign) -/
@[reflection] theorem textbook_signature_over_digest_reflected (n : ℕ) : (2 ^ (8 * n)) = ((2 ^ 8) ^ n) := Eq.symm (textbook_signature_over_digest n)
