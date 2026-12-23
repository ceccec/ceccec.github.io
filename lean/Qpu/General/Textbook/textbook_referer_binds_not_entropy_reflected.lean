import Qpu.General.Textbook.textbook_referer_binds_not_entropy

/-- textbook_referer_binds_not_entropy reflected by its shape (examples: seal-referer) -/
@[reflection] theorem textbook_referer_binds_not_entropy_reflected (α : Type) [Fintype α] : (Fintype.card α) = (Fintype.card (α × Unit)) := Eq.symm (textbook_referer_binds_not_entropy α)
