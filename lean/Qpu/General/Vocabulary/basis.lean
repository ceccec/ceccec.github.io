import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.basis

namespace Vocabulary

/-- Every string of `n` bits: the basis a simulator of `n` qubits stores one amplitude for. -/
def basis : Nat → List (List Bool)
  | 0 => [[]]
  | n + 1 => (basis n).map (false :: ·) ++ (basis n).map (true :: ·)



end Vocabulary
