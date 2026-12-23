import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_patent_number_well_formed

/-- textbook_patent_number_well_formed reflected by its shape (examples: ) -/
@[reflection] theorem textbook_patent_number_well_formed_reflected (a b c : ℕ) : (a + b + c) = (Fintype.card (Fin a ⊕ Fin b ⊕ Fin c)) := Eq.symm (textbook_patent_number_well_formed a b c)
