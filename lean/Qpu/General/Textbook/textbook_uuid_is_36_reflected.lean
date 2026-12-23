import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_uuid_is_36

/-- textbook_uuid_is_36 reflected by its shape (examples: legal-audit-offline) -/
@[reflection] theorem textbook_uuid_is_36_reflected (a b : Nat) : (a + b) = (Fintype.card (Fin a ⊕ Fin b)) := Eq.symm (textbook_uuid_is_36 a b)
