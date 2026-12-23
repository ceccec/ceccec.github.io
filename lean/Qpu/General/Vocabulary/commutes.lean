import Qpu.General.MlKem.q
import Qpu.General.Vocabulary.Pauli
import Qpu.General.Vocabulary.odd

namespace Vocabulary

/-- Two Pauli strings commute when they clash at an even number of places. -/
def commutes (p q : Pauli) : Bool :=
  !(xor (odd (List.zipWith and p.1 q.2)) (odd (List.zipWith and p.2 q.1)))


end Vocabulary
