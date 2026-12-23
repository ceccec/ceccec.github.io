import Qpu.Physics.Operator

namespace QuantumCircuit
open HilbertSpace Operator QuantumGate Qubit QuantumProcessor

/-- SWAP of qubits 0 and 1 of three -/
def swap01 : Mat := kron 2 SWAP idm




end QuantumCircuit
