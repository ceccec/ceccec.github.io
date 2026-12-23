import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Physics.QuantumEntanglement.ghzQuantumOutput
import Qpu.Physics.QuantumEntanglement.ghzRoundWon

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- Score one quantum-table row against question triple `(x, y, z)`. -/
def quantumCheck (r : Nat) (x y z : Bool) : Nat :=
  match ghzQuantumOutput r with
  | (a, b, c) => if ghzRoundWon a b c x y z then 1 else 0




end QuantumEntanglement
end Qpu.Verify.Entangle
