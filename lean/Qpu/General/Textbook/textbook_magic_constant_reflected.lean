import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_magic_constant
import Qpu.Physics.HilbertSpace.i

/-- textbook_magic_constant reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_magic_constant_reflected (n : Nat) : ((n ^ 2 + 1) * n ^ 2) = ((∑ i ∈ Finset.range (n ^ 2 + 1), i) * 2) := Eq.symm (textbook_magic_constant n)
