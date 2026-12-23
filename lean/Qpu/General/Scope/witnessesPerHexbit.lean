import Qpu.General.Lattice.n
import Qpu.General.Mint.mint


/-- The witnesses one hexbit spends: `n` doubled in the exponent, so the hexbit's own span squared. -/
def witnessesPerHexbit : Nat := mint (n + n)
