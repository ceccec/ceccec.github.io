import Qpu.General.Sha3.b

/-- memo is the identity on a pure function: a memo that only ever holds f y at y answers f x at every x, read or computed (examples: metrics-memo) -/
theorem textbook_memo_identity {α β : Type} (f : α → β) (m : α → Option β) (h : ∀ y b, m y = some b → b = f y) (x : α) : (m x).getD (f x) = f x := by cases hm : m x with | none => rfl | some b => exact h x b hm
