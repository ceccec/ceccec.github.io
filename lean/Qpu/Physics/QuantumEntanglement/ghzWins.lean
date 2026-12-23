import Qpu.Physics.QuantumEntanglement.ghzRoundWon

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- Wins of a deterministic classical strategy over the four GHZ rounds. -/
def ghzWins (a0 a1 b0 b1 c0 c1 : Bool) : Nat :=
  (if ghzRoundWon a0 b0 c0 false false false then 1 else 0) +
  (if ghzRoundWon a0 b1 c1 false true true then 1 else 0) +
  (if ghzRoundWon a1 b0 c1 true false true then 1 else 0) +
  (if ghzRoundWon a1 b1 c0 true true false then 1 else 0)



end QuantumEntanglement
end Qpu.Verify.Entangle
