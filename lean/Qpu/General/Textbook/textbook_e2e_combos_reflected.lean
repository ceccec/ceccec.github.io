import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_e2e_combos
import Qpu.Processing.QuantumGate.H

/-- textbook_e2e_combos reflected by its shape (examples: e2e-requests) -/
@[reflection] theorem textbook_e2e_combos_reflected {α β : Type*} [DecidableEq β] (f : α → β) (s : Finset α) (t : Finset β) (H : ∀ x ∈ s, f x ∈ t) : (∑ b ∈ t, (s.filter fun a => f a = b).card) = (s.card) := Eq.symm (textbook_e2e_combos f s t H)
