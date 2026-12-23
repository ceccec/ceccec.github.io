import Qpu.General.Lattice.coins
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

/-- the Mersenne prime 2^2 − 1 (3) equals mint coins − seed. -/
theorem mersenne_3 : mint coins - seed = 3 := rfl
