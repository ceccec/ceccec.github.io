import Qpu.General.Textbook.textbook_workspace_round_trip
import Qpu.Processing.QuantumGate.g

/-- textbook_workspace_round_trip reflected by its shape (examples: google-workspace-form, google-workspace-form-violations, google-workspace-response) -/
@[reflection] theorem textbook_workspace_round_trip_reflected {α β : Type} (f : α → β) (g : β → α) (h : Function.LeftInverse f g) : (id) = ((f ∘ g) ∘ (f ∘ g)) := Eq.symm (textbook_workspace_round_trip f g h)
