import Qpu.General.Lattice.n
import Qpu.General.Thousand.bisect
import Qpu.General.Thousand.probe
import Qpu.General.Thousand.searchFuel

namespace Thousand

/-- The least size at which a formula that never shrinks reaches `n`. -/
def least (f : Nat → Nat) (n : Nat) : Nat := bisect f n searchFuel (n - n) (probe f n searchFuel (n - n))


end Thousand
