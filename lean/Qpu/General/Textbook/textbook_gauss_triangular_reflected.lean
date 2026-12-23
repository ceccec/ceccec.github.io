import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_gauss_triangular
import Qpu.Physics.HilbertSpace.i

/-- textbook_gauss_triangular reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_gauss_triangular_reflected (n : Nat) : ((n + 1) * n) = ((∑ i ∈ Finset.range (n + 1), i) * 2) := Eq.symm (textbook_gauss_triangular n)
