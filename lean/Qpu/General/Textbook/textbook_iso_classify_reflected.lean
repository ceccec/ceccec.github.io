import Qpu.General.Textbook.textbook_iso_classify

/-- textbook_iso_classify reflected by its shape (examples: validate-iso-classify) -/
@[reflection] theorem textbook_iso_classify_reflected {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α] [Sub α] [OrderedSub α] (cited files : α) (h : cited ≤ files) : (files) = (cited + (files - cited)) := Eq.symm (textbook_iso_classify cited files h)
