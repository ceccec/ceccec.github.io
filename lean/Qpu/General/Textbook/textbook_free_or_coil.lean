
/-- every call is free or a coil: with truncated subtraction (ℕ among its models), when the free calls are among the calls, the coils and the free make the calls, (c − f) + f = c. From Mathlib's `tsub_add_cancel_of_le` (examples: metrics-bill, repository-penalty-way) -/
theorem textbook_free_or_coil {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α]
    [Sub α] [OrderedSub α] (calls free : α) (h : free ≤ calls) : calls - free + free = calls :=
  tsub_add_cancel_of_le h
