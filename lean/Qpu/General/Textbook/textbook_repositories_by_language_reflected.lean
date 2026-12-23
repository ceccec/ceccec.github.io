import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_repositories_by_language

/-- textbook_repositories_by_language reflected by its shape (examples: repositories) -/
@[reflection] theorem textbook_repositories_by_language_reflected {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : (∑ k ∈ t, (s.filter (fun x => f x = k)).card) = (s.card) := Eq.symm (textbook_repositories_by_language f s t h)
