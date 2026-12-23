
/-- every file read is either classified or named unclassified: with truncated subtraction (ℕ among its models), the classified and the rest make the files, c + (f − c) = f when c ≤ f. From Mathlib's `add_tsub_cancel_of_le` (examples: validate-iso-classify) -/
theorem textbook_iso_classify {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α]
    [Sub α] [OrderedSub α] (cited files : α) (h : cited ≤ files) : cited + (files - cited) = files :=
  add_tsub_cancel_of_le h
