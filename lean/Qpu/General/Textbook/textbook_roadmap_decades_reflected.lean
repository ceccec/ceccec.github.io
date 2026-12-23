import Qpu.General.Lattice.n
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_roadmap_decades

/-- textbook_roadmap_decades reflected by its shape (examples: roadmap-all) -/
@[reflection] theorem textbook_roadmap_decades_reflected (b m n : ℕ) : (b ^ (m + n)) = (b ^ m * b ^ n) := Eq.symm (textbook_roadmap_decades b m n)
