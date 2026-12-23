import Qpu.Processing.QuantumAlgorithm.dj

namespace Sha3

def suffix (domain : List Nat) : Nat :=
  (domain.zipIdx.foldl (fun acc dj => acc + dj.1 * _root_.coins ^ dj.2) 0)
    + _root_.coins ^ domain.length





end Sha3
