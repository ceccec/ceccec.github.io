import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_ancient_law

/-- textbook_ancient_law reflected by its shape (examples: legal-ancient) -/
@[reflection] theorem textbook_ancient_law_reflected (a b : Nat) : (a + b) = (Fintype.card (Fin a ⊕ Fin b)) := Eq.symm (textbook_ancient_law a b)
