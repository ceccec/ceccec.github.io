import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed


/-- the Shor modulus, named by the lattice: rays · (faces − seed) = 7 · 13 -/
def shorModulus : Nat := rays * (faces - seed)
