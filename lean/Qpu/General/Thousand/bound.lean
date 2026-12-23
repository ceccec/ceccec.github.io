import Qpu.General.Lattice.coins
import Qpu.General.Thousand.thousandBits

namespace Thousand

/-- The thousand-bit bound: the first number that needs more than a thousand bits. -/
def bound : Nat := coins ^ thousandBits



end Thousand
