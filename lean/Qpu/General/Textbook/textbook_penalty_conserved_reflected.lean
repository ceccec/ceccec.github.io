import Qpu.General.Textbook.textbook_penalty_conserved

/-- textbook_penalty_conserved reflected by its shape (examples: ) -/
@[reflection] theorem textbook_penalty_conserved_reflected {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftReflectLE α] (opened cleared openNow : α) (h : cleared + openNow = opened) : (openNow) = (opened - cleared) := Eq.symm (textbook_penalty_conserved opened cleared openNow h)
