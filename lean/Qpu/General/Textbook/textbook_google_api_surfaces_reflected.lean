import Qpu.General.Textbook.textbook_google_api_surfaces

/-- textbook_google_api_surfaces reflected by its shape -/
@[reflection] theorem textbook_google_api_surfaces_reflected {α β : Type*} [Fintype α] [Fintype β] (e : α ≃ β) : (Fintype.card β) = (Fintype.card α) := Eq.symm (textbook_google_api_surfaces e)
