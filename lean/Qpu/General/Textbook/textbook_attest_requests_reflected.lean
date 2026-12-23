import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_attest_requests

/-- textbook_attest_requests reflected by its shape (examples: attest-plan) -/
@[reflection] theorem textbook_attest_requests_reflected (n : Nat) : (n + 1) = (Fintype.card (Option (Fin n))) := Eq.symm (textbook_attest_requests n)
