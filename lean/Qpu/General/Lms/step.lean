import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Sha2

namespace Lms

/-- The step between the heights the standard admits, as the register's own `n` and `coins`. -/
def step : Nat := n + coins

end Lms
