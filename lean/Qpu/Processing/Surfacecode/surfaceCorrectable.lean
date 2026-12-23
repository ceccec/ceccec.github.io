import Qpu.General.Lattice.coins
import Qpu.General.Lattice.seed


def surfaceCorrectable (d : Nat) : Nat := (d - seed) / coins
