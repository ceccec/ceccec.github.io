import Qpu.General.MlDsa.k
import Qpu.Processing.QuantumAlgorithm.wPow
import Qpu.Processing.QuantumGate.ZW

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- the quantum Fourier transform on three qubits, unscaled: entry (j, k) is ω^(jk) -/
def qft (j k : Nat) : ZW := wPow (j * k)

end QuantumAlgorithm
