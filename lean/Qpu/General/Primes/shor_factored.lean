import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed

/-- the Shor modulus (91) is the product of its two prime factors: rays · (faces − seed) = 7 · 13. -/
theorem shor_factored : rays * (faces - seed) = 91 := rfl
