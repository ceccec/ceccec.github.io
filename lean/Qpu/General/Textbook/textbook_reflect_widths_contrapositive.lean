import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_reflect_widths

/-- the contrapositive of textbook_reflect_widths (examples: fold-reflect-widths) -/
@[reflection] theorem textbook_reflect_widths_contrapositive (t n : Nat) : ¬ ((n - t % n) * (t / n) + t % n * (t / n + 1) = t) → ¬ ((0 < n)) := fun hc hh => hc (textbook_reflect_widths t n hh)
