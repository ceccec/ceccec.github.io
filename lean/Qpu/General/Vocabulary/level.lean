import Qpu.General.Lattice.n
import Qpu.General.Sha3.w

namespace Vocabulary

/-- The energy of level `n` of an oscillator of frequency `w` and anharmonicity `a`, both in megahertz. -/
def level (w a n : Nat) : Nat := n * w - a * (n * (n - 1) / 2)



end Vocabulary
