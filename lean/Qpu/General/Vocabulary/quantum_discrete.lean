import Qpu.General.Lattice.n
import Qpu.General.MlKem.q

namespace Vocabulary

/-- 3.2.5 quantum, noun: levels that are whole multiples of a quantum have no level between two neighbours. -/
theorem quantum_discrete (q n m : Nat) (h : n * q < m * q) : (n + 1) * q ≤ m * q :=
  Nat.mul_le_mul_right q (Nat.lt_of_mul_lt_mul_right h)

end Vocabulary
