import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumAlgorithm.iqft
import Qpu.Processing.QuantumAlgorithm.qft
import Qpu.Processing.QuantumAlgorithm.sum8

namespace QuantumAlgorithm

/-- the QFT on three qubits is unitary: QFT · QFT† = 8 · I -/
theorem qft_unitary : ∀ j, j < 8 → ∀ k, k < 8 → sum8 (fun i => qft j i * iqft i k) = if j = k then 8 else 0 := by decide +kernel

end QuantumAlgorithm
