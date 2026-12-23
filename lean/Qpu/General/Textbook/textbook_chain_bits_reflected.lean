import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_chain_bits

/-- textbook_chain_bits reflected by its shape (examples: verify-scan) -/
@[reflection] theorem textbook_chain_bits_reflected (k : Nat) : (2 ^ (4 * k)) = ((16 : Nat) ^ k) := Eq.symm (textbook_chain_bits k)
