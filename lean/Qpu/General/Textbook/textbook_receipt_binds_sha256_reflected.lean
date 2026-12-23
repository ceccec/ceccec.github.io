import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_receipt_binds_sha256

/-- textbook_receipt_binds_sha256 reflected by its shape (examples: algorithm-factor-order-composite, algorithm-impossible-decode-wrong-witness, algorithm-factor-test-integer) -/
@[reflection] theorem textbook_receipt_binds_sha256_reflected (n : ℕ) : (2 ^ (4 * n)) = (Fintype.card (Fin n → Fin (2 ^ 4))) := Eq.symm (textbook_receipt_binds_sha256 n)
