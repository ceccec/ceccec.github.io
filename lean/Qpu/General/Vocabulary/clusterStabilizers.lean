import Qpu.General.Vocabulary.Pauli

namespace Vocabulary

/-- The stabilizers of the cluster state on a line of three qubits: X on a qubit and Z on its neighbours. -/
def clusterStabilizers : List Pauli :=
  [ ([true, false, false], [false, true, false])
  , ([false, true, false], [true, false, true])
  , ([false, false, true], [false, true, false]) ]



end Vocabulary
