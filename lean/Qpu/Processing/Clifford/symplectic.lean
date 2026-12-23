import Qpu.General.Mint.mint
import Qpu.Processing.Clifford.sympProd


def symplectic (nn : Nat) : Nat := mint (nn * nn) * sympProd nn
