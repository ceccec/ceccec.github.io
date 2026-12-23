import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_repository_watch_leads

/-- textbook_repository_watch_leads reflected by its shape (examples: repository-watch) -/
@[reflection] theorem textbook_repository_watch_leads_reflected {Kind : Type} [Fintype Kind] (Lead : Kind → Type) [∀ k, Fintype (Lead k)] : (∑ k, Fintype.card (Lead k)) = (Fintype.card (Σ k, Lead k)) := Eq.symm (textbook_repository_watch_leads Lead)
