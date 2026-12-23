import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k


def groverIters (k : Nat) : Nat := (plane * (faces - seed) - n * n) * mint k / (coins * coins * (plane * hexbit + seed))
