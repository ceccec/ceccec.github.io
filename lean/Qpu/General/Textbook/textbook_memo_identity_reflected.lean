import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_memo_identity

/-- textbook_memo_identity reflected by its shape, equality (examples: metrics-memo) -/
@[reflection] theorem textbook_memo_identity_reflected {α β : Type} (f : α → β) (m : α → Option β) (h : ∀ y b, m y = some b → b = f y) (x : α) : (f x) = ((m x).getD (f x)) := Eq.symm (textbook_memo_identity f m h x)
