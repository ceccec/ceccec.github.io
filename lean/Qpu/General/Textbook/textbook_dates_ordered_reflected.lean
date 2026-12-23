import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_dates_ordered

/-- textbook_dates_ordered reflected by its shape, order (examples: textbook-dates-ordered) -/
@[reflection] theorem textbook_dates_ordered_reflected (a b : Nat) (h : a ≤ b) (σ : Nat) : σ - (b) ≤ σ - (a) := Nat.sub_le_sub_left (textbook_dates_ordered a b h) σ
