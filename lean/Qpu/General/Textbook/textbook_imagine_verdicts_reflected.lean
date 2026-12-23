import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_imagine_verdicts

/-- textbook_imagine_verdicts reflected by its shape (examples: imagine-two) -/
@[reflection] theorem textbook_imagine_verdicts_reflected {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : (∑ k ∈ t, (s.filter (fun x => f x = k)).card) = (s.card) := Eq.symm (textbook_imagine_verdicts f s t h)
