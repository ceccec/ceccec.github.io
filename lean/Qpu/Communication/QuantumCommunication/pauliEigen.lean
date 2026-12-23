import Qpu.Physics.HilbertSpace.Vec

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- the six Pauli eigenstates on one qubit, unnormalised: |0⟩, |1⟩, |0⟩ ± |1⟩, |0⟩ ± i|1⟩ -/
def pauliEigen (s : Nat) : Vec := fun r =>
  if r = 0 then (if s = 1 then 0 else 1) else if r = 1 then (match s with | 0 => 0 | 1 => 1 | 2 => 1 | 3 => -1 | 4 => GI.i | _ => -GI.i) else 0


end QuantumCommunication
