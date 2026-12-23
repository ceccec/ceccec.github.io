import Qpu.Physics.QuantumEntanglement.chshRoundWon

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- Wins of a deterministic classical strategy over the four CHSH rounds. -/
def chshWins (a0 a1 b0 b1 : Bool) : Nat :=
  (if chshRoundWon a0 b0 false false then 1 else 0) +
  (if chshRoundWon a0 b1 false true then 1 else 0) +
  (if chshRoundWon a1 b0 true false then 1 else 0) +
  (if chshRoundWon a1 b1 true true then 1 else 0)




end QuantumEntanglement
end Qpu.Verify.Entangle
