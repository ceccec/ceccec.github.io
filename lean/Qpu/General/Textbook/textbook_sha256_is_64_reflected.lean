import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_sha256_is_64

/-- textbook_sha256_is_64 reflected by its shape (examples: seal-text, match-pattern-seal) -/
@[reflection] theorem textbook_sha256_is_64_reflected (n : ℕ) : (2 ^ (4 * n)) = ((2 ^ 4) ^ n) := Eq.symm (textbook_sha256_is_64 n)
