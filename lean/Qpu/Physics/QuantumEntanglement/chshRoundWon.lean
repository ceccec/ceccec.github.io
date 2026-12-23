import Qpu.General.Sha3.b

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- One CHSH round: won iff `a ⊕ b = x ∧ y`. -/
def chshRoundWon (a b x y : Bool) : Bool := (a ^^ b) == (x && y)


end QuantumEntanglement
end Qpu.Verify.Entangle
