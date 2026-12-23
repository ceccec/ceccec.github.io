import Qpu.General.Sha3.capacity

/-- unused capacity is conserved: with truncated subtraction (ℕ among its models), the used and the idle make the capacity, u + (c − u) = c when u ≤ c, for every measure. From Mathlib's `add_tsub_cancel_of_le` (examples: repository-capacity) -/
theorem textbook_capacity_conserved {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α]
    [Sub α] [OrderedSub α] (capacity used : α) (h : used ≤ capacity) : used + (capacity - used) = capacity :=
  add_tsub_cancel_of_le h
