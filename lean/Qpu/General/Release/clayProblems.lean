import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces


/-- The Clay problems the register counts: the cuboctahedron's faces split by the coins. -/
def clayProblems : Nat := faces / coins
