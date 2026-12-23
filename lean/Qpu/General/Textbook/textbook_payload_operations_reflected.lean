import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_payload_operations
import Qpu.Processing.QuantumGate.H

/-- textbook_payload_operations reflected by its shape (examples: legal-court-method) -/
@[reflection] theorem textbook_payload_operations_reflected {α β : Type*} [DecidableEq β] (f : α → β) (s : Finset α) (t : Finset β) (H : ∀ x ∈ s, f x ∈ t) : (∑ b ∈ t, (s.filter fun a => f a = b).card) = (s.card) := Eq.symm (textbook_payload_operations f s t H)
