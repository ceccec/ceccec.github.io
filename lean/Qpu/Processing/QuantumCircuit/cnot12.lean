import Qpu.Physics.Operator

namespace QuantumCircuit
open HilbertSpace Operator QuantumGate Qubit QuantumProcessor

/-- CNOT from qubit 1 to qubit 2 of three -/
def cnot12 : Mat := kron 4 idm CNOT

end QuantumCircuit
