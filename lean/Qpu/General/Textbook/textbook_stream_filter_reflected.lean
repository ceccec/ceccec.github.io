import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_stream_filter

/-- textbook_stream_filter reflected by its shape (examples: fold-stream) -/
@[reflection] theorem textbook_stream_filter_reflected (n f : ℕ) (h : f ≤ n) : (f) = (n - (n - f)) := Eq.symm (textbook_stream_filter n f h)
