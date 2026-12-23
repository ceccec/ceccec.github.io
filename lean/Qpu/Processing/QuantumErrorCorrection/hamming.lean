import Qpu.Physics.HilbertSpace.i

namespace QuantumErrorCorrection

/-- Hamming check `j` reads the qubits whose position (1 to 7) has bit `j` set -/
def hamming (j i : Nat) : Bool := (i + 1) / 2 ^ j % 2 == 1

end QuantumErrorCorrection
