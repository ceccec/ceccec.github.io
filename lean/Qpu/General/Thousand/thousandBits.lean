import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Lattice.vertices

namespace Thousand

/-- A thousand bits: ten cubed, where ten is the register's vertices and coins and the cube is its own `n`. -/
def thousandBits : Nat := (vertices + coins) ^ n


end Thousand
