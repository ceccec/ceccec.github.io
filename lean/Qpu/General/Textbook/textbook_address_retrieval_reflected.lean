import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_address_retrieval

/-- textbook_address_retrieval reflected by its shape (examples: raid-binding0-mirror) -/
@[reflection] theorem textbook_address_retrieval_reflected {α β : Type} (f : α ↪ β) (a b : α) : (a = b) ↔ (f a = f b) := Iff.symm (textbook_address_retrieval f a b)
