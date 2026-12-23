import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Y
import Qpu.Processing.QuantumGate.Z

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- the one-qubit Pauli `P(x, z) = i^(x·z) · X^x · Z^z` -/
def pauli (x z : Bool) : Mat := match x, z with
  | false, false => idm
  | true, false => X
  | false, true => Z
  | true, true => Y


end CircuitBasedQuantumComputing
