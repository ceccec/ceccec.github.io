import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_cert_validity_bound

/-- textbook_cert_validity_bound reflected by its shape (examples: attest-read) -/
@[reflection] theorem textbook_cert_validity_bound_reflected (a b L : Nat) : (b ≤ a + L) ↔ (b - a ≤ L) := Iff.symm (textbook_cert_validity_bound a b L)
