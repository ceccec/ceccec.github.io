import Qpu.General.Textbook.textbook_free_or_coil

/-- textbook_free_or_coil reflected by its shape (examples: metrics-bill, repository-penalty-way) -/
@[reflection] theorem textbook_free_or_coil_reflected {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α] [Sub α] [OrderedSub α] (calls free : α) (h : free ≤ calls) : (calls) = (calls - free + free) := Eq.symm (textbook_free_or_coil calls free h)
