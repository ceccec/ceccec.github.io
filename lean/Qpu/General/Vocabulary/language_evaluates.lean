import Qpu.General.Sha3.b
import Qpu.General.Vocabulary.Term

namespace Vocabulary

/-- 3.1.6 programming language: a term of the language has one meaning, and addition of terms is addition of meanings. -/
theorem language_evaluates (a b : Term) :
    (Term.add a b).eval = a.eval + b.eval ∧ (Term.add (.lit 2) (.mul (.lit 3) (.lit 4))).eval = 14 :=
  ⟨rfl, by decide⟩

end Vocabulary
