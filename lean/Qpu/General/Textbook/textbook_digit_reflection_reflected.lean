import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_digit_reflection

/-- textbook_digit_reflection reflected by its shape (examples: clay-reflection) -/
@[reflection] theorem textbook_digit_reflection_reflected (n d : ℕ) (h : d ≤ n) : ((n) = (d + (n - d))) ∧ ((d) = (n - (n - d))) := ⟨Eq.symm (textbook_digit_reflection n d h).1, Eq.symm (textbook_digit_reflection n d h).2⟩
