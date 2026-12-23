import Qpu.General.Textbook.textbook_standards_sliced

/-- textbook_standards_sliced reflected by its shape (examples: standards-validate, textbook-education) -/
@[reflection] theorem textbook_standards_sliced_reflected {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftReflectLE α] (covered uncovered total : α) (h : covered + uncovered = total) : (covered) = (total - uncovered) := Eq.symm (textbook_standards_sliced covered uncovered total h)
