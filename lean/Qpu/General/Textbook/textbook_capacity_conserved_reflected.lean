import Qpu.General.Sha3.capacity
import Qpu.General.Textbook.textbook_capacity_conserved

/-- textbook_capacity_conserved reflected by its shape (examples: repository-capacity) -/
@[reflection] theorem textbook_capacity_conserved_reflected {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α] [Sub α] [OrderedSub α] (capacity used : α) (h : used ≤ capacity) : (capacity) = (used + (capacity - used)) := Eq.symm (textbook_capacity_conserved capacity used h)
