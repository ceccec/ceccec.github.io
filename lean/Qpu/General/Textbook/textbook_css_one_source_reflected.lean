import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_css_one_source

/-- textbook_css_one_source reflected by its shape (examples: css-one-source, fold-hex-one-source) -/
@[reflection] theorem textbook_css_one_source_reflected (n : Nat) : (n % 360) = (((n : ZMod 360)).val) := Eq.symm (textbook_css_one_source n)
