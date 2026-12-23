import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_integers_first

/-- textbook_integers_first reflected by its shape, equality (examples: audit-self) -/
@[reflection] theorem textbook_integers_first_reflected (a b : Nat) (v : Nat → Bool) (h : a = b) : (v b) = (v a) := Eq.symm (textbook_integers_first a b v h)
