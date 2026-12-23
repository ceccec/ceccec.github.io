import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_processor_cells

/-- textbook_processor_cells reflected by its shape (examples: dashboard-processor) -/
@[reflection] theorem textbook_processor_cells_reflected (f k : ℕ) : ((k ^ f) = (Fintype.card (Fin f → Fin k))) ∧ ((0) = (k ^ f - k ^ f)) := ⟨Eq.symm (textbook_processor_cells f k).1, Eq.symm (textbook_processor_cells f k).2⟩
