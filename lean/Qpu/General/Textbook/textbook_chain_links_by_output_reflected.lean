import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_chain_links_by_output

/-- textbook_chain_links_by_output reflected by its shape (examples: none yet) -/
@[reflection] theorem textbook_chain_links_by_output_reflected (n : ℕ) : (n) = (((Finset.range (n + 1)).erase 0).card) := Eq.symm (textbook_chain_links_by_output n)
