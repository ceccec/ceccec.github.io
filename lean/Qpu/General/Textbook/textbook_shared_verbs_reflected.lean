import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_shared_verbs

/-- textbook_shared_verbs reflected by its shape (examples: audit-declarations) -/
@[reflection] theorem textbook_shared_verbs_reflected {α : Type*} {k : ℕ} (decls : Finset α) (kind : α → Fin k) : (∑ j : Fin k, (decls.filter (fun x => kind x = j)).card) = (decls.card) := Eq.symm (textbook_shared_verbs decls kind)
