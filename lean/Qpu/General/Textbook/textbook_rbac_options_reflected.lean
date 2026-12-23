import Qpu.General.Textbook.textbook_rbac_options

/-- textbook_rbac_options reflected by its shape (examples: fold-harmonic-rbac) -/
@[reflection] theorem textbook_rbac_options_reflected {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α] [Sub α] [OrderedSub α] (allowed all : α) (h : allowed ≤ all) : (all) = (all - allowed + allowed) := Eq.symm (textbook_rbac_options allowed all h)
