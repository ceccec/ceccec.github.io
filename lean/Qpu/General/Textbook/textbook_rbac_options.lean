
/-- a role's allowed combinations and the ones it may not make are all of them: with truncated subtraction (ℕ among its models), (a − l) + l = a when l ≤ a. From Mathlib's `tsub_add_cancel_of_le` (examples: fold-harmonic-rbac) -/
theorem textbook_rbac_options {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α]
    [Sub α] [OrderedSub α] (allowed all : α) (h : allowed ≤ all) : all - allowed + allowed = all :=
  tsub_add_cancel_of_le h
