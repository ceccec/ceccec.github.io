import Qpu.General.Lattice.coins
import Qpu.General.Lattice.seed


def surfacePhysical (d : Nat) : Nat := coins * d ^ 2 - coins * d + seed
