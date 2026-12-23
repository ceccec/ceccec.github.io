import Qpu.Processing.Stabilizer.P1

namespace Qpu.Verify.Stabilizer

/-- Conjugation by SWAP: exchanges the two qubits' Pauli factors. -/
def conjSwap (ct : P1 × P1) : P1 × P1 := (ct.2, ct.1)




end Qpu.Verify.Stabilizer
