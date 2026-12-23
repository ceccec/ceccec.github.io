import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_mentions_by_source

/-- textbook_mentions_by_source reflected by its shape (examples: compete-mentions) -/
@[reflection] theorem textbook_mentions_by_source_reflected {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : (∑ k ∈ t, (s.filter (fun x => f x = k)).card) = (s.card) := Eq.symm (textbook_mentions_by_source f s t h)
