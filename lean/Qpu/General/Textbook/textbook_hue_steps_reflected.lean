import Qpu.General.Lattice.n
import Qpu.General.Sha2
import Qpu.General.Textbook.textbook_hue_steps

/-- textbook_hue_steps reflected by its shape (examples: css-rays) -/
@[reflection] theorem textbook_hue_steps_reflected (n step : Nat) : (n * step) = (∑ _i ∈ Finset.range n, step) := Eq.symm (textbook_hue_steps n step)
