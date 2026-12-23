import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_mcp_directories
import Qpu.Processing.QuantumGate.H

/-- textbook_mcp_directories reflected by its shape (examples: discover-lead-registry, discover-directories-keyed) -/
@[reflection] theorem textbook_mcp_directories_reflected {α β : Type*} [DecidableEq β] (f : α → β) (s : Finset α) (t : Finset β) (H : ∀ x ∈ s, f x ∈ t) : (∑ b ∈ t, (s.filter fun a => f a = b).card) = (s.card) := Eq.symm (textbook_mcp_directories f s t H)
