import Qpu.General.AesGcm
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint


def fused : Nat := faces * mint (bits + seed)
