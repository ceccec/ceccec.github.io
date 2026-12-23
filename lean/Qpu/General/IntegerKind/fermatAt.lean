import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k


/-- The Fermat form: one more than a power of a power of two. -/
def fermatAt (k : Nat) : Nat := mint (mint k) + seed
