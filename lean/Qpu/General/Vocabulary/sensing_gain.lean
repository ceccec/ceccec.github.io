import Qpu.General.Lattice.n

namespace Vocabulary

/-- 3.6.4 quantum sensing: the precision `n` entangled probes reach is at least the precision `n` separate probes reach. -/
theorem sensing_gain (n : Nat) : n ≤ n * n := Nat.le_mul_self n

end Vocabulary
