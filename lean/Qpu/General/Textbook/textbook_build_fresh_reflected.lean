import Qpu.General.Textbook.textbook_build_fresh

/-- textbook_build_fresh reflected by its shape (examples: repository-predeploy) -/
@[reflection] theorem textbook_build_fresh_reflected {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α] [Sub α] [OrderedSub α] (built source : α) (h : source ≤ built) : (built) = (built - source + source) := Eq.symm (textbook_build_fresh built source h)
