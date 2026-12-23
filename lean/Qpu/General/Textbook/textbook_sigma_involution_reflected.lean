import Qpu.General.Textbook.textbook_sigma_involution

/-- textbook_sigma_involution reflected by its shape (examples: verify-witnesses, verify-witnesses-merge, verify-radar) -/
@[reflection] theorem textbook_sigma_involution_reflected {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α] [Sub α] [OrderedSub α] [AddLeftReflectLE α] (d x : α) (h : x ≤ d) : (x) = (d - (d - x)) := Eq.symm (textbook_sigma_involution d x h)
