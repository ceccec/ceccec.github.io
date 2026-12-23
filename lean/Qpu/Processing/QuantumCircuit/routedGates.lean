
namespace QuantumCircuit
open HilbertSpace Operator QuantumGate Qubit QuantumProcessor

/-- the gates of a CNOT routed over a path of distance `d`: a SWAP in and out for each step past the first, and the CNOT -/
def routedGates (d : Nat) : Nat := 2 * (d - 1) + 1



end QuantumCircuit
