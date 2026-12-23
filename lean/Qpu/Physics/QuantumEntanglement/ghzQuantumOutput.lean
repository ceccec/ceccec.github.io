
namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- GHZ response table for three-qubit trinity X/Y measurements. -/
def ghzQuantumOutput : Nat → Bool × Bool × Bool
  | 0 => (false, false, false)
  | 1 => (false, false, true)
  | 2 => (false, true, false)
  | _ => (true, false, false)


end QuantumEntanglement
end Qpu.Verify.Entangle
