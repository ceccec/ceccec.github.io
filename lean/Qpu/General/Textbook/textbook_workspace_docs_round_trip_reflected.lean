import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_workspace_docs_round_trip

/-- textbook_workspace_docs_round_trip reflected by its shape (examples: google-workspace-docs, google-workspace-docs-lost) -/
@[reflection] theorem textbook_workspace_docs_round_trip_reflected {α β : Type*} (shape : α → β) (back : α → α) (h : ∀ x, shape (back x) = shape x) (n : ℕ) (x : α) : (shape x) = (shape (back^[n] x)) := Eq.symm (textbook_workspace_docs_round_trip shape back h n x)
