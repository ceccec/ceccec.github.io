
/-- an entry already held is not added again: inserting it leaves the set as it was, however often it is penalised. From Mathlib's `Finset.insert_eq_of_mem` (examples: repository-penalty-once) -/
theorem textbook_penalty_once {α : Type} [DecidableEq α] (s : Finset α) (a : α) (h : a ∈ s) : insert a s = s := Finset.insert_eq_of_mem h
