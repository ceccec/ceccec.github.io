import Qpu.General.Textbook.textbook_clay_bridge

/-- textbook_clay_bridge reflected by its shape (examples: clay-reflection) -/
@[reflection] theorem textbook_clay_bridge_reflected {α : Type*} [AddCommMonoid α] [PartialOrder α] [Sub α] [OrderedSub α] [ExistsAddOfLE α] [AddLeftMono α] [AddLeftReflectLE α] (d x : α) (h : x ≤ d) : ((x) = (d - (d - x))) ∧ ((d) = ((d - x) + x)) ∧ ((d) = (d - 0)) ∧ ((0) = (d - d)) := ⟨Eq.symm (textbook_clay_bridge d x h).1, Eq.symm (textbook_clay_bridge d x h).2.1, Eq.symm (textbook_clay_bridge d x h).2.2.1, Eq.symm (textbook_clay_bridge d x h).2.2.2⟩
