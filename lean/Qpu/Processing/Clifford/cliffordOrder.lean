import Qpu.General.Mint.mint
import Qpu.Processing.Clifford.symplectic


def cliffordOrder (nn : Nat) : Nat := mint (2 * nn) * symplectic nn
