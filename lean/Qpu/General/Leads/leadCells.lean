import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Mint.mint


def leadCells : Nat := mint (coins * coins) * (n * n * n)
