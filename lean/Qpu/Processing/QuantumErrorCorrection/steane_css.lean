import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumErrorCorrection.hamming

namespace QuantumErrorCorrection

/-- Steane is CSS: every pair of checks overlaps on an even number of qubits, so the X and Z checks commute -/
theorem steane_css : ∀ a, a < 3 → ∀ b, b < 3 → ((List.range 7).filter fun i => hamming a i && hamming b i).length % 2 = 0 := by decide

end QuantumErrorCorrection
