import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_hash_bits

/-- textbook_hash_bits reflected by its shape (examples: ) -/
@[reflection] theorem textbook_hash_bits_reflected (k : Nat) : (Fintype.card (Fin (4 * k) → Bool)) = (Fintype.card (Fin k → Fin 16)) := Eq.symm (textbook_hash_bits k)
