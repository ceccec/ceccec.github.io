import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_grover_search

/-- textbook_grover_search reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_grover_search_reflected (k : Nat) : (2 ^ k) = (Nat.sqrt (2 ^ (2 * k))) := Eq.symm (textbook_grover_search k)
