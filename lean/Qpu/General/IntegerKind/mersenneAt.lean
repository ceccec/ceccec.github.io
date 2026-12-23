import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k


/-- The Mersenne form: one less than a power of two. -/
def mersenneAt (k : Nat) : Nat := mint k - seed
