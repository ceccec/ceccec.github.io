import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- One GHZ/Mermin round (input parity zero): won iff a⊕b⊕c = x∨y∨z. -/
def ghzRoundWon (a b c x y z : Bool) : Bool := (a ^^ b ^^ c) == (x || y || z)


end QuantumEntanglement
end Qpu.Verify.Entangle
