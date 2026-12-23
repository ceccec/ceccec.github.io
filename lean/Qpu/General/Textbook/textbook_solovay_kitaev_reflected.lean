import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_solovay_kitaev

/-- textbook_solovay_kitaev reflected by its shape (examples: algorithm-solovay-kitaev) -/
@[reflection] theorem textbook_solovay_kitaev_reflected (n : ℕ) (h : n ≠ 0) : (n) = (orderOf (Complex.exp (2 * Real.pi * Complex.I / n))) := Eq.symm (textbook_solovay_kitaev n h)
