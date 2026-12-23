import Qpu.General.Lattice.coins
import Qpu.General.Lattice.vertices
import Qpu.General.Thousand.thousandBits

namespace Thousand

/-- The fuel the search spends: a hundred sizes above the thousand bits, which no family here outruns. -/
def searchFuel : Nat := thousandBits + (vertices + coins) ^ coins


end Thousand
