import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_foreign_verdicts

/-- textbook_foreign_verdicts reflected by its shape (examples: match-foreign-verdict) -/
@[reflection] theorem textbook_foreign_verdicts_reflected {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : (∑ k ∈ t, (s.filter (fun x => f x = k)).card) = (s.card) := Eq.symm (textbook_foreign_verdicts f s t h)
