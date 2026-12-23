import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_bernstein_vazirani

/-- textbook_bernstein_vazirani reflected by its shape (examples: algorithm-bernstein-vazirani) -/
@[reflection] theorem textbook_bernstein_vazirani_reflected {n : Nat} (s t : Fin n → ZMod 2) (h : ∀ x, s ⬝ᵥ x = t ⬝ᵥ x) : (t) = (s) := Eq.symm (textbook_bernstein_vazirani s t h)
