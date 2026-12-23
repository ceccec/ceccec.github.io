import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_reflect_widths

/-- textbook_reflect_widths reflected by its shape (examples: fold-reflect-widths) -/
@[reflection] theorem textbook_reflect_widths_reflected (t n : Nat) (hn : 0 < n) (σ : Nat) : σ - (t) = σ - ((n - t % n) * (t / n) + t % n * (t / n + 1)) := congrArg (σ - ·) (Eq.symm (textbook_reflect_widths t n hn))
