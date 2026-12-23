import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_truncated_subtraction_cancels

/-- textbook_truncated_subtraction_cancels reflected by its shape (examples: match-url-fallback) -/
@[reflection] theorem textbook_truncated_subtraction_cancels_reflected {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftReflectLE α] (n k : α) : (n) = (n + k - k) := Eq.symm (textbook_truncated_subtraction_cancels n k)
