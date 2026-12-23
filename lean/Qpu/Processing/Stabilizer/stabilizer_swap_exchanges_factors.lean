import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.conjSwap

namespace Qpu.Verify.Stabilizer

/-- SWAP exchanges the two qubits' Pauli factors. -/
theorem stabilizer_swap_exchanges_factors (ct : P1 × P1) : conjSwap ct = (ct.2, ct.1) := rfl

end Qpu.Verify.Stabilizer
