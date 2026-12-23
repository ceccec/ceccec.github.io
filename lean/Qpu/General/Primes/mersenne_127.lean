import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

/-- the Mersenne prime 2^7 − 1 (127) equals mint rays − seed. -/
theorem mersenne_127 : mint rays - seed = 127 := rfl
