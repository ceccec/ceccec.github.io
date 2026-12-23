import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed

/-- the Shor modulus equals the binomial too: rays · (faces − seed) = choose faces coins. -/
theorem shor_modulus_binomial : rays * (faces - seed) = choose faces coins := rfl
