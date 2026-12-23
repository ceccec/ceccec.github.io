import Qpu.General.Sha3.b

namespace QuantumProcessor
open Qubit

/-- two sites are coupled when they are neighbours along a row or on the same bit of consecutive rows -/
def coupled (a b : Nat × Nat) : Bool :=
  (a.1 == b.1 && (a.2 + 1 == b.2 || b.2 + 1 == a.2)) || (a.2 == b.2 && (a.1 + 1 == b.1 || b.1 + 1 == a.1))


end QuantumProcessor
