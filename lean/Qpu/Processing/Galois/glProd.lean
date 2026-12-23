import Qpu.General.Mint.mint
import Qpu.Physics.HilbertSpace.i


def glProd : Nat → Nat → Nat | _, 0 => 1 | nn, i + 1 => (mint nn - mint i) * glProd nn i
